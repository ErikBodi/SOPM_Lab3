import * as Location from 'expo-location';

const weatherApi = 'https://api.open-meteo.com/v1/forecast';

export async function getCurrentLocation() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
        throw new Error('Permisiunea pentru locație a fost refuzată.');
    }
    if (!(await Location.hasServicesEnabledAsync())) {
        throw new Error('Locația nu este disponibilă pe acest dispozitiv.');
    }

    let timeoutId;
    const timeout = new Promise((_, reject) => {
        timeoutId = setTimeout(() => reject(new Error('A expirat timpul pentru obținerea locației.')), 10000);
    });
    try {
        const position = await Promise.race([
            Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low }),
            timeout
        ]);
        return { latitude: position.coords.latitude, longitude: position.coords.longitude };
    } finally {
        clearTimeout(timeoutId);
    }
}

export async function fetchLocalWeather({ latitude, longitude }) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
        const query = [
            `latitude=${encodeURIComponent(latitude)}`,
            `longitude=${encodeURIComponent(longitude)}`,
            'current=weather_code,is_day',
            'timezone=auto'
        ].join('&');
        const response = await fetch(`${weatherApi}?${query}`, {
            signal: controller.signal,
            headers: { Accept: 'application/json' }
        });

        if (!response.ok) {
            throw new Error(`Open-Meteo returned HTTP ${response.status}.`);
        }

        const data = await response.json();
        const code = data.current?.weather_code;
        const isDay = data.current?.is_day;
        if (!Number.isInteger(code) || (isDay !== 0 && isDay !== 1)) {
            throw new Error('Open-Meteo returned incomplete current weather data.');
        }

        return { code, isDay: isDay === 1 };
    } finally {
        clearTimeout(timeoutId);
    }
}

export function describeWeather({ code, isDay }) {
    const rainCodes = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99];
    const cloudyCodes = [3, 45, 48, 71, 73, 75, 77, 85, 86];
    let theme;
    let description;

    if (rainCodes.includes(code)) {
        theme = isDay ? 'weather-day-rain' : 'weather-night-rain';
        description = isDay ? 'Ploaie pe timp de zi' : 'Ploaie pe timp de noapte';
    } else if (cloudyCodes.includes(code)) {
        theme = isDay ? 'weather-day-cloudy' : 'weather-night-cloudy';
        description = isDay ? 'Cer înnorat pe timp de zi' : 'Cer înnorat pe timp de noapte';
    } else if (isDay) {
        theme = 'weather-day-clear';
        description = 'Vreme senină pe timp de zi';
    } else {
        theme = 'weather-night-clear';
        description = 'Noapte senină';
    }

    return { theme, description };
}
