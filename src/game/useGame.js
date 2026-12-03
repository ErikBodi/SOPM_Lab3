import { useEffect, useReducer, useRef } from 'react';
import { sfx } from '../audio/sfx';
import { baseCases } from '../data/cases';
import { burstEmbers, flashScreen } from './effects';
import { canUseAbility, gameReducer, getCurrentCase, initialState, isLastLevel } from './gameReducer';
import { shuffleWithRandomOrg } from './shuffle';

// Leagă regulile pure din gameReducer de partea „impură”: amestecare, sunete, animații.
export function useGame() {
    const [state, dispatch] = useReducer(gameReducer, initialState);
    const startRequest = useRef(0);
    const currentCase = getCurrentCase(state);
    const suspects = currentCase?.suspects;

    // Fiecare (re)începere de caz amestecă din nou suspecții.
    useEffect(() => {
        if (!suspects) {
            return undefined;
        }
        let cancelled = false;
        shuffleWithRandomOrg(suspects).then(order => {
            if (!cancelled) {
                dispatch({ type: 'SET_ORDER', ids: order.map(suspect => suspect.id) });
            }
        });
        return () => {
            cancelled = true;
        };
    }, [state.roundId, suspects]);

    async function start() {
        const request = ++startRequest.current;
        const cases = await shuffleWithRandomOrg(baseCases);
        if (request === startRequest.current) {
            dispatch({ type: 'START', cases });
        }
    }

    function backToMenu() {
        startRequest.current += 1;
        dispatch({ type: 'BACK_TO_MENU' });
    }

    function select(id) {
        if (!state.accusation && !state.clearedIds.includes(id)) {
            sfx.select();
        }
        dispatch({ type: 'SELECT', id });
    }

    function activateAbility() {
        if (!canUseAbility(state)) {
            return;
        }
        sfx.ability();
        // Alegerea aleatoare stă aici ca reducerul să rămână pur.
        const candidates = currentCase.suspects.filter(suspect =>
            suspect.id !== currentCase.killerId && !state.clearedIds.includes(suspect.id));
        const vouched = candidates[Math.floor(Math.random() * candidates.length)];
        dispatch({ type: 'USE_ABILITY', vouchedId: vouched?.id });
    }

    function accuse() {
        if (!state.selectedId || state.accusation) {
            return;
        }
        const card = state.selectedId;
        if (state.selectedId !== currentCase.killerId) {
            flashScreen('danger');
            sfx.fail();
        } else {
            burstEmbers(card);
            flashScreen('success');
            if (isLastLevel(state)) {
                sfx.victory();
                setTimeout(() => burstEmbers(card, {
                    count: 60,
                    palette: ['#f0c36e', '#ffe9a8', '#9be0bf', '#ff7a45']
                }), 450);
            } else {
                sfx.success();
            }
        }
        dispatch({ type: 'ACCUSE' });
    }

    // Butonul care apare după acuzație: următorul caz, reluare sau joc nou.
    function advance() {
        if (!state.accusation) {
            return;
        }
        if (!state.accusation.correct) {
            dispatch({ type: 'RETRY_CASE' });
        } else if (isLastLevel(state)) {
            start();
        } else {
            dispatch({ type: 'NEXT_CASE' });
        }
    }

    const clearCardFx = id => dispatch({ type: 'CLEAR_FX', id });

    return { state, currentCase, start, backToMenu, select, activateAbility, accuse, advance, clearCardFx };
}
