import { describe, expect, it } from 'vitest';
import {
    canUseAbility,
    gameReducer,
    getCurrentCase,
    getSolvedCount,
    getSummary,
    initialState,
    isCardSelected,
    isLastLevel
} from './gameReducer';

// Un caz fals, independent de datele reale din cases.js.
const makeCase = (abilityType, extra = {}) => ({
    title: `Caz ${abilityType}`,
    intro: '',
    evidence: 'Probe de test.',
    extraClue: 'Indiciu de test.',
    ally: { name: 'Aliat', role: 'Rol', ability: '', abilityType },
    killerId: 'k',
    suspects: [
        { id: 'k', name: 'Killer', statement: 'Minciună' },
        { id: 'a', name: 'Ana', statement: 'Adevăr' },
        { id: 'b', name: 'Bob', statement: 'Adevăr' }
    ],
    ...extra
});

// Pornește un joc cu cazurile date și aplică pe rând acțiunile.
const play = (cases, ...actions) =>
    actions.reduce(gameReducer, gameReducer(initialState, { type: 'START', cases }));

const select = id => ({ type: 'SELECT', id });
const ACCUSE = { type: 'ACCUSE' };
const USE_ABILITY = { type: 'USE_ABILITY' };

describe('pornirea jocului', () => {
    it('START deschide primul caz și scrie în jurnal', () => {
        const state = play([makeCase('verify')]);

        expect(state.screen).toBe('game');
        expect(state.level).toBe(1);
        expect(state.gameId).toBe(1);
        expect(state.journal).toHaveLength(1);
        expect(state.journal[0]).toContain('Caz verify');
        expect(getCurrentCase(state).killerId).toBe('k');
    });

    it('fiecare START crește gameId și roundId', () => {
        const first = play([makeCase('verify')]);
        const second = gameReducer(first, { type: 'START', cases: [makeCase('verify')] });

        expect(second.gameId).toBe(first.gameId + 1);
        expect(second.roundId).toBe(first.roundId + 1);
    });

    it('BACK_TO_MENU revine la meniu și păstrează gameId', () => {
        const state = gameReducer(play([makeCase('verify')], select('a')), { type: 'BACK_TO_MENU' });

        expect(state.screen).toBe('menu');
        expect(state.gameId).toBe(1);
        expect(state.cases).toEqual([]);
        expect(state.selectedId).toBeNull();
    });

    it('SET_ORDER salvează ordinea suspecților', () => {
        const state = play([makeCase('verify')], { type: 'SET_ORDER', ids: ['b', 'k', 'a'] });
        expect(state.suspectOrder).toEqual(['b', 'k', 'a']);
    });

    it('o acțiune necunoscută nu schimbă starea', () => {
        const state = play([makeCase('verify')]);
        expect(gameReducer(state, { type: 'NU_EXISTA' })).toBe(state);
    });
});

describe('selecția', () => {
    it('SELECT setează suspectul selectat', () => {
        const state = play([makeCase('verify')], select('a'));

        expect(state.selectedId).toBe('a');
        expect(isCardSelected(state, 'a')).toBe(true);
        expect(isCardSelected(state, 'b')).toBe(false);
    });

    it('un suspect confirmat inocent nu mai poate fi selectat', () => {
        const state = play([makeCase('clear')], select('a'), USE_ABILITY, select('a'));

        expect(state.clearedIds).toContain('a');
        expect(state.selectedId).toBeNull();
        expect(state.status.text).toContain('deja confirmat');
    });

    it('după acuzație selecția nu mai schimbă nimic', () => {
        const accused = play([makeCase('verify')], select('k'), ACCUSE);
        const after = gameReducer(accused, select('a'));

        expect(after).toBe(accused);
        expect(isCardSelected(after, 'k')).toBe(false);
    });
});

describe('acuzația', () => {
    it('acuzația corectă marchează cazul rezolvat', () => {
        const state = play([makeCase('verify'), makeCase('clue')], select('k'), ACCUSE);

        expect(state.accusation).toEqual({ id: 'k', correct: true });
        expect(state.status.tone).toBe('success');
        expect(state.cardFx.k).toBe('flipping');
        expect(getSolvedCount(state)).toBe(1);
    });

    it('acuzația corectă fără abilitate folosită dă bonus', () => {
        const state = play([makeCase('verify')], select('k'), ACCUSE);
        expect(state.bonuses).toBe(1);
    });

    it('acuzația corectă după folosirea abilității nu dă bonus', () => {
        const state = play([makeCase('verify')], select('k'), USE_ABILITY, ACCUSE);
        expect(state.bonuses).toBe(0);
    });

    it('acuzația greșită crește numărul de greșeli', () => {
        const state = play([makeCase('verify')], select('a'), ACCUSE);

        expect(state.accusation).toEqual({ id: 'a', correct: false });
        expect(state.mistakes).toBe(1);
        expect(state.bonuses).toBe(0);
        expect(state.status.tone).toBe('danger');
        expect(state.cardFx.a).toBe('shake');
        expect(getSolvedCount(state)).toBe(0);
    });

    it('ACCUSE fără suspect selectat nu schimbă starea', () => {
        const state = play([makeCase('verify')]);
        expect(gameReducer(state, ACCUSE)).toBe(state);
    });

    it('a doua acuzație în același caz este ignorată', () => {
        const state = play([makeCase('verify')], select('a'), ACCUSE);
        expect(gameReducer(state, ACCUSE)).toBe(state);
    });

    it('mesajul de victorie folosește numărul real de cazuri', () => {
        const cases = [makeCase('verify'), makeCase('clue'), makeCase('clear')];
        const state = play(cases,
            select('k'), ACCUSE, { type: 'NEXT_CASE' },
            select('k'), ACCUSE, { type: 'NEXT_CASE' },
            select('k'), ACCUSE);

        expect(isLastLevel(state)).toBe(true);
        expect(state.status.text).toContain('toate cele 3 cazuri');
    });
});

describe('avansarea între cazuri', () => {
    it('NEXT_CASE trece la următorul nivel și resetează cazul', () => {
        const state = play([makeCase('verify'), makeCase('clue')],
            select('k'), USE_ABILITY, ACCUSE, { type: 'NEXT_CASE' });

        expect(state.level).toBe(2);
        expect(state.selectedId).toBeNull();
        expect(state.abilityUsed).toBe(false);
        expect(state.accusation).toBeNull();
        expect(state.suspectOrder).toBeNull();
        expect(getCurrentCase(state).ally.abilityType).toBe('clue');
    });

    it('RETRY_CASE reia același caz și păstrează greșelile', () => {
        const before = play([makeCase('verify')], select('a'), USE_ABILITY, ACCUSE);
        const state = gameReducer(before, { type: 'RETRY_CASE' });

        expect(state.level).toBe(1);
        expect(state.roundId).toBe(before.roundId + 1);
        expect(state.mistakes).toBe(1);
        expect(state.abilitiesUsed).toBe(1);
        expect(state.abilityUsed).toBe(false);
        expect(state.accusation).toBeNull();
        expect(state.clearedIds).toEqual([]);
    });

    it('jurnalul se păstrează între cazuri', () => {
        const state = play([makeCase('verify'), makeCase('clue')],
            select('k'), ACCUSE, { type: 'NEXT_CASE' });

        expect(state.journal[0]).toMatch(/^Cazul 1:/);
        expect(state.journal.at(-1)).toMatch(/^Cazul 2:/);
    });

    it('CLEAR_FX scoate doar animația suspectului dat', () => {
        const state = play([makeCase('pair')], select('k'), select('a'), USE_ABILITY);
        const after = gameReducer(state, { type: 'CLEAR_FX', id: 'k' });

        expect(after.cardFx).toEqual({ a: state.cardFx.a });
    });
});

describe('abilități', () => {
    it('o abilitate poate fi folosită o singură dată pe caz', () => {
        const once = play([makeCase('clue')], USE_ABILITY);
        const twice = gameReducer(once, USE_ABILITY);

        expect(once.abilityUsed).toBe(true);
        expect(once.abilitiesUsed).toBe(1);
        expect(canUseAbility(once)).toBe(false);
        expect(twice).toBe(once);
    });

    it('abilitatea nu mai poate fi folosită după acuzație', () => {
        const state = play([makeCase('clue')], select('a'), ACCUSE);

        expect(canUseAbility(state)).toBe(false);
        expect(gameReducer(state, USE_ABILITY)).toBe(state);
    });

    it('folosirea abilității apare în jurnal', () => {
        const state = play([makeCase('clue')], USE_ABILITY);
        expect(state.journal.at(-1)).toContain('și-a folosit abilitatea');
    });

    describe('verify', () => {
        it('cere un suspect selectat', () => {
            expect(canUseAbility(play([makeCase('verify')]))).toBe(false);
            expect(canUseAbility(play([makeCase('verify')], select('a')))).toBe(true);
        });

        it('găsește contradicția la killer', () => {
            const state = play([makeCase('verify')], select('k'), USE_ABILITY);

            expect(state.status.tone).toBe('danger');
            expect(state.cardFx.k).toBe('ability-hit-danger');
        });

        it('confirmă declarația unui inocent', () => {
            const state = play([makeCase('verify')], select('a'), USE_ABILITY);

            expect(state.status.tone).toBe('success');
            expect(state.cardFx.a).toBe('ability-hit-safe');
        });
    });

    describe('clue', () => {
        it('dezvăluie indiciul fără să ceară selecție', () => {
            const start = play([makeCase('clue')]);
            const state = gameReducer(start, USE_ABILITY);

            expect(canUseAbility(start)).toBe(true);
            expect(start.clueRevealed).toBe(false);
            expect(state.clueRevealed).toBe(true);
        });
    });

    describe('pair', () => {
        it('selectează cel mult doi suspecți', () => {
            const state = play([makeCase('pair')], select('k'), select('a'));

            expect(state.pairIds).toEqual(['k', 'a']);
            expect(isCardSelected(state, 'k')).toBe(true);
            expect(isCardSelected(state, 'a')).toBe(true);
        });

        it('al treilea suspect îl înlocuiește pe primul', () => {
            const state = play([makeCase('pair')], select('k'), select('a'), select('b'));
            expect(state.pairIds).toEqual(['a', 'b']);
        });

        it('un clic pe un suspect selectat îl deselectează', () => {
            const state = play([makeCase('pair')], select('k'), select('a'), select('k'));

            expect(state.pairIds).toEqual(['a']);
            expect(state.selectedId).toBe('a');
        });

        it('funcționează doar cu exact doi suspecți', () => {
            expect(canUseAbility(play([makeCase('pair')], select('k')))).toBe(false);
            expect(canUseAbility(play([makeCase('pair')], select('k'), select('a')))).toBe(true);
        });

        it('spune când killerul este în pereche', () => {
            const state = play([makeCase('pair')], select('k'), select('a'), USE_ABILITY);

            expect(state.status.text).toContain('este unul dintre');
            expect(state.cardFx).toEqual({ k: 'ability-hit-danger', a: 'ability-hit-danger' });
        });

        it('spune când killerul nu este în pereche', () => {
            const state = play([makeCase('pair')], select('a'), select('b'), USE_ABILITY);

            expect(state.status.text).toContain('nu este killerul');
            expect(state.cardFx).toEqual({ a: 'ability-hit-safe', b: 'ability-hit-safe' });
        });

        it('după folosire, selecția revine la un singur suspect', () => {
            const state = play([makeCase('pair')], select('a'), select('b'), USE_ABILITY, select('k'));

            expect(state.selectedId).toBe('k');
            expect(isCardSelected(state, 'k')).toBe(true);
            expect(isCardSelected(state, 'a')).toBe(false);
        });
    });

    describe('clear', () => {
        it('confirmă un inocent și îl scoate din selecție', () => {
            const state = play([makeCase('clear')], select('a'), USE_ABILITY);

            expect(state.clearedIds).toEqual(['a']);
            expect(state.selectedId).toBeNull();
            expect(state.status.tone).toBe('success');
        });

        it('nu confirmă killerul, dar consumă abilitatea', () => {
            const state = play([makeCase('clear')], select('k'), USE_ABILITY);

            expect(state.clearedIds).toEqual([]);
            expect(state.status.tone).toBe('danger');
            expect(state.abilityUsed).toBe(true);
        });
    });

    describe('witness', () => {
        it('confirmă suspectul primit prin vouchedId', () => {
            const state = play([makeCase('witness')], { type: 'USE_ABILITY', vouchedId: 'b' });

            expect(state.clearedIds).toEqual(['b']);
            expect(state.status.text).toContain('Bob');
        });

        it('deselectează suspectul confirmat dacă era selectat', () => {
            const state = play([makeCase('witness')], select('b'), { type: 'USE_ABILITY', vouchedId: 'b' });
            expect(state.selectedId).toBeNull();
        });

        it('păstrează selecția dacă a fost confirmat alt suspect', () => {
            const state = play([makeCase('witness')], select('a'), { type: 'USE_ABILITY', vouchedId: 'b' });
            expect(state.selectedId).toBe('a');
        });
    });
});

describe('scorul final (getSummary)', () => {
    const fiveCases = Array.from({ length: 5 }, () => makeCase('verify'));
    const summary = (mistakes, bonuses) => getSummary({ ...initialState, cases: fiveCases, mistakes, bonuses });

    it('fără greșeli și fără bonusuri scorul este numărul de cazuri', () => {
        expect(summary(0, 0)).toEqual({ total: 5, score: 5, stars: 3 });
    });

    it('scorul maxim este dublul numărului de cazuri', () => {
        expect(summary(0, 5)).toEqual({ total: 5, score: 10, stars: 5 });
    });

    it('scorul nu scade sub 0', () => {
        expect(summary(20, 0).score).toBe(0);
        expect(summary(20, 0).stars).toBe(0);
    });

    it('scorul nu depășește maximul', () => {
        expect(summary(0, 50).score).toBe(10);
    });

    it('greșelile scad din scor', () => {
        expect(summary(2, 3).score).toBe(6);
    });

    it('un joc jucat cap-coadă dă scorul așteptat', () => {
        // Cazul 1: corect fără abilitate (+1 bonus)
        // Cazul 2: o greșeală, apoi corect cu abilitate
        const state = play([makeCase('verify'), makeCase('clue')],
            select('k'), ACCUSE, { type: 'NEXT_CASE' },
            select('a'), ACCUSE, { type: 'RETRY_CASE' },
            USE_ABILITY, select('k'), ACCUSE);

        expect(state.mistakes).toBe(1);
        expect(state.bonuses).toBe(1);
        expect(state.abilitiesUsed).toBe(1);
        expect(getSummary(state)).toEqual({ total: 2, score: 2, stars: 1 });
    });
});
