import { useCallback, useEffect, useRef, useState } from 'react';
import { resolveTheme } from '../theme/themes';
import { describeWeather, fetchLocalWeather, getCurrentLocation } from './weather';

const MANUAL_MESSAGES = {
    light: 'Fundal manual: luminos.',
    dark: 'Fundal manual: întunecat.'
};

// Fundalul jocului: dinamic (după vremea locală) sau manual (luminos/întunecat).
export function useBackground({ active, gameId }) {
    const [mode, setMode] = useState('dynamic');
    const [manualTheme, setManualTheme] = useState('dark');
    const [weather, setWeather] = useState(null);
    const [message, setMessage] = useState('');
    const latestRequest = useRef(0);

    const selectDynamic = useCallback(async () => {
        const request = ++latestRequest.current;
        setMode('dynamic');
        setWeather(null);
        setMessage('Se verifică vremea locală; telefonul poate cere acces la locație.');

        try {
            const location = await getCurrentLocation();
            const current = await fetchLocalWeather(location);
            if (request !== latestRequest.current) {
                return;
            }
            const appearance = describeWeather(current);
            setWeather({ theme: appearance.theme, isDay: current.isDay });
            setMessage(`${appearance.description}. Fundal dinamic activ.`);
        } catch (error) {
            if (request !== latestRequest.current) {
                return;
            }
            setWeather(null);
            setMessage(`${error.message} Se folosește fundalul standard.`);
            console.warn('Could not update the game background from local weather.', error);
        }
    }, []);

    const selectManual = useCallback(theme => {
        latestRequest.current += 1;
        setMode('manual');
        setManualTheme(theme);
        setMessage(MANUAL_MESSAGES[theme]);
    }, []);

    // Fiecare joc nou pornește pe fundalul dinamic.
    useEffect(() => {
        if (!active) {
            return undefined;
        }
        // Sincronizare cu un sistem extern (locație + Open-Meteo); mesajul „Se verifică...”
        // trebuie afișat imediat, de aceea starea se schimbă la pornirea efectului.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        selectDynamic();
        return () => {
            latestRequest.current += 1;
        };
    }, [active, gameId, selectDynamic]);

    let classes;
    if (mode === 'manual') {
        classes = [manualTheme === 'light' ? 'theme-light' : 'manual-dark'];
    } else if (weather) {
        classes = weather.isDay ? [weather.theme, 'theme-light'] : [weather.theme];
    } else {
        classes = ['manual-dark'];
    }

    return { mode, manualTheme, message, classes, theme: resolveTheme(classes), selectDynamic, selectManual };
}
