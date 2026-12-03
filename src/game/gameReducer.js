// Regulile jocului, ca funcții pure. Sunetele și animațiile sunt în useGame.js.

const DEFAULT_STATUS = {
    text: 'Selectează un suspect și compară declarația cu probele.',
    tone: ''
};

export const initialState = {
    screen: 'menu', // 'menu' | 'game'
    gameId: 0,
    roundId: 0, // crește la fiecare (re)începere de caz
    cases: [],
    level: 1,
    suspectOrder: null, // id-urile în ordinea afișării; null cât timp se amestecă
    selectedId: null,
    pairIds: [], // selecția pentru abilitatea „pair”
    clearedIds: [],
    abilityUsed: false,
    clueRevealed: false,
    accusation: null, // { id, correct }
    cardFx: {}, // id suspect -> clasa animației care rulează
    status: DEFAULT_STATUS,
    journal: [],
    mistakes: 0,
    abilitiesUsed: 0,
    bonuses: 0
};

export const getCurrentCase = state => state.cases[state.level - 1] ?? null;

const findSuspect = (currentCase, id) => currentCase.suspects.find(suspect => suspect.id === id);

const isPairMode = state => getCurrentCase(state).ally.abilityType === 'pair' && !state.abilityUsed;

export function canUseAbility(state) {
    const currentCase = getCurrentCase(state);
    if (!currentCase || state.abilityUsed || state.accusation) {
        return false;
    }
    const { abilityType } = currentCase.ally;
    if (abilityType === 'clue' || abilityType === 'witness') {
        return true;
    }
    return abilityType === 'pair' ? state.pairIds.length === 2 : state.selectedId !== null;
}

export function isCardSelected(state, id) {
    if (state.accusation) {
        return false;
    }
    return isPairMode(state) ? state.pairIds.includes(id) : id === state.selectedId;
}

export const isLastLevel = state => state.level === state.cases.length;

export const getSolvedCount = state => state.level - 1 + (state.accusation?.correct ? 1 : 0);

export function getSummary(state) {
    const total = state.cases.length;
    const score = Math.max(0, Math.min(total * 2, total + state.bonuses - state.mistakes));
    return { total, score, stars: Math.round(score / 2) };
}

function log(state, message, level = state.level) {
    return [...state.journal, `Cazul ${level}: ${message}`];
}

function startRound(state, level) {
    const currentCase = state.cases[level - 1];
    return {
        ...state,
        level,
        roundId: state.roundId + 1,
        suspectOrder: null,
        selectedId: null,
        pairIds: [],
        clearedIds: [],
        abilityUsed: false,
        clueRevealed: false,
        accusation: null,
        cardFx: {},
        status: DEFAULT_STATUS,
        journal: log(state, `A început cazul „${currentCase.title}”. Probe: ${currentCase.evidence}`, level)
    };
}

function selectSuspect(state, id) {
    if (state.accusation) {
        return state;
    }
    if (state.clearedIds.includes(id)) {
        return { ...state, status: { text: 'Acest suspect a fost deja confirmat ca inocent.', tone: 'success' } };
    }

    const currentCase = getCurrentCase(state);
    if (!isPairMode(state)) {
        return {
            ...state,
            pairIds: [id],
            selectedId: id,
            status: { text: 'Suspect selectat. Folosește abilitatea sau formulează acuzația.', tone: '' },
            journal: log(state, `Ai selectat ${findSuspect(currentCase, id).name}.`)
        };
    }

    let pairIds;
    if (state.pairIds.includes(id)) {
        pairIds = state.pairIds.filter(pairId => pairId !== id);
    } else if (state.pairIds.length < 2) {
        pairIds = [...state.pairIds, id];
    } else {
        pairIds = [state.pairIds[1], id];
    }
    const names = pairIds.map(pairId => findSuspect(currentCase, pairId).name);
    return {
        ...state,
        pairIds,
        selectedId: pairIds[pairIds.length - 1] ?? null,
        status: { text: `${pairIds.length} din 2 suspecți selectați pentru comparație.`, tone: '' },
        journal: log(state, names.length
            ? `Suspecți selectați pentru comparație: ${names.join(' și ')}.`
            : 'Ai golit selecția pentru comparație.')
    };
}

// Rezultatul abilității, ca modificări parțiale de stare.
function resolveAbility(state, currentCase, vouchedId) {
    const { ally, killerId, suspects } = currentCase;

    switch (ally.abilityType) {
        case 'verify': {
            const suspect = findSuspect(currentCase, state.selectedId);
            const isKiller = suspect.id === killerId;
            return {
                status: isKiller
                    ? { text: `${ally.name} găsește o contradicție: „${suspect.statement}” nu poate fi adevărată.`, tone: 'danger' }
                    : { text: `${ally.name} confirmă că declarația lui ${suspect.name} este compatibilă cu probele.`, tone: 'success' },
                cardFx: { [suspect.id]: isKiller ? 'ability-hit-danger' : 'ability-hit-safe' }
            };
        }
        case 'clue':
            return {
                clueRevealed: true,
                status: { text: `${ally.name} a găsit un indiciu suplimentar în arhive.`, tone: 'success' }
            };
        case 'pair': {
            const containsKiller = state.pairIds.includes(killerId);
            const names = state.pairIds.map(id => findSuspect(currentCase, id).name).join(' și ');
            const fx = containsKiller ? 'ability-hit-danger' : 'ability-hit-safe';
            return {
                status: {
                    text: containsKiller
                        ? `Analiza alchimică arată că killerul este unul dintre ${names}.`
                        : `Analiza alchimică arată că nici ${names} nu este killerul.`,
                    tone: 'success'
                },
                cardFx: Object.fromEntries(state.pairIds.map(id => [id, fx]))
            };
        }
        case 'clear': {
            const suspect = findSuspect(currentCase, state.selectedId);
            if (suspect.id === killerId) {
                return {
                    status: { text: `Oracolul nu poate confirma că ${suspect.name} este inocent.`, tone: 'danger' },
                    cardFx: { [suspect.id]: 'ability-hit-danger' }
                };
            }
            return {
                clearedIds: [...state.clearedIds, suspect.id],
                selectedId: null,
                status: { text: `Oracolul confirmă că ${suspect.name} este inocent. Îl poți elimina din lista suspecților.`, tone: 'success' },
                cardFx: { [suspect.id]: 'ability-hit-safe' }
            };
        }
        case 'witness': {
            const suspect = suspects.find(item => item.id === vouchedId);
            return {
                clearedIds: [...state.clearedIds, vouchedId],
                selectedId: state.selectedId === vouchedId ? null : state.selectedId,
                status: { text: `${ally.name} confirmă că ${suspect.name} este inocent.`, tone: 'success' },
                cardFx: { [vouchedId]: 'ability-hit-safe' }
            };
        }
        default:
            return {};
    }
}

function applyAbility(state, vouchedId) {
    if (!canUseAbility(state)) {
        return state;
    }
    const currentCase = getCurrentCase(state);
    const changes = resolveAbility(state, currentCase, vouchedId);
    return {
        ...state,
        ...changes,
        abilityUsed: true,
        abilitiesUsed: state.abilitiesUsed + 1,
        journal: log(state, `${currentCase.ally.name} și-a folosit abilitatea. ${changes.status.text}`)
    };
}

function accuse(state) {
    if (!state.selectedId || state.accusation) {
        return state;
    }
    const currentCase = getCurrentCase(state);
    const correct = state.selectedId === currentCase.killerId;
    const accused = findSuspect(currentCase, state.selectedId);

    let status;
    if (!correct) {
        status = { text: 'Acuzație greșită. Killerul a scăpat; reia investigația acestui caz.', tone: 'danger' };
    } else if (isLastLevel(state)) {
        status = { text: `Acuzație corectă! Ai rezolvat toate cele ${state.cases.length} cazuri și ai salvat satele.`, tone: 'success' };
    } else {
        status = { text: 'Acuzație corectă! Ai găsit killerul și ai salvat satul.', tone: 'success' };
    }

    return {
        ...state,
        accusation: { id: accused.id, correct },
        mistakes: state.mistakes + (correct ? 0 : 1),
        bonuses: state.bonuses + (correct && !state.abilityUsed ? 1 : 0),
        cardFx: { [accused.id]: correct ? 'flipping' : 'shake' },
        status,
        journal: log(state, `Ai acuzat ${accused.name}. ${correct ? 'Acuzație corectă.' : 'Acuzație greșită; cazul trebuie reluat.'}`)
    };
}

export function gameReducer(state, action) {
    switch (action.type) {
        case 'START':
            return startRound({
                ...initialState,
                screen: 'game',
                gameId: state.gameId + 1,
                roundId: state.roundId,
                cases: action.cases
            }, 1);
        case 'BACK_TO_MENU':
            return { ...initialState, gameId: state.gameId, roundId: state.roundId };
        case 'SET_ORDER':
            return { ...state, suspectOrder: action.ids };
        case 'SELECT':
            return selectSuspect(state, action.id);
        case 'USE_ABILITY':
            return applyAbility(state, action.vouchedId);
        case 'ACCUSE':
            return accuse(state);
        case 'NEXT_CASE':
            return startRound(state, state.level + 1);
        case 'RETRY_CASE':
            return startRound(state, state.level);
        case 'CLEAR_FX': {
            const { [action.id]: _finished, ...cardFx } = state.cardFx;
            return { ...state, cardFx };
        }
        default:
            return state;
    }
}
