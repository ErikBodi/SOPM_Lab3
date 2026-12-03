import { Platform } from 'react-native';

// Echivalentul claselor CSS de pe <body> din versiunea web: un fundal (gradient)
// și o paletă de culori, întunecată sau luminoasă.

export const BACKGROUNDS = {
    'manual-dark': ['#111914', '#20251f', '#141815'],
    'theme-light': ['#f4efe4', '#e3e9dd', '#d4dfd6'],
    'weather-day-clear': ['#f7e8bd', '#e6edce', '#bed6bd'],
    'weather-day-cloudy': ['#b9c3bd', '#aebdb6', '#869b91'],
    'weather-day-rain': ['#64777b', '#536b70', '#384c52'],
    'weather-night-clear': ['#101525', '#1a2035', '#101b25'],
    'weather-night-cloudy': ['#20262d', '#30373c', '#1c252b'],
    'weather-night-rain': ['#111c29', '#1d2b39', '#101923']
};

const dark = {
    light: false,
    text: '#ffffff',
    heading: '#f0d8a6',
    level: '#e9c987',
    weather: '#d0c4b2',
    intro: '#f1eadc',
    instructions: '#f0d8a6',
    progressText: '#f0d8a6',
    success: '#00ff99',
    danger: '#ff7777',
    panelBg: 'rgba(22, 31, 29, 0.95)',
    panelBorder: '#67b99a',
    panelText: '#ffffff',
    panelHeading: '#9be0bf',
    panelMuted: '#d0c4b2',
    logBg: 'rgba(0, 0, 0, 0.2)',
    summaryBg: 'rgba(22, 31, 29, 0.96)',
    summaryBorder: '#d3b57c',
    summaryHeading: '#f0d8a6',
    summaryText: '#f1eadc',
    rating: '#f0c36e',
    dialogBg: '#171717',
    dialogText: '#ffffff',
    footer: 'rgba(255, 255, 255, 0.72)',
    musicBg: 'rgba(15, 20, 17, 0.98)',
    musicHeading: '#f0d8a6',
    musicText: '#f1eadc'
};

const light = {
    ...dark,
    light: true,
    text: '#25251f',
    heading: '#286b48',
    level: '#286b48',
    weather: '#286b48',
    intro: '#286b48',
    instructions: '#286b48',
    progressText: '#286b48',
    success: '#24643d',
    danger: '#8a2828',
    panelBg: 'rgba(239, 250, 242, 0.96)',
    panelBorder: '#4c8a6c',
    panelText: '#202a24',
    panelHeading: '#286b48',
    panelMuted: '#5a6258',
    logBg: 'rgba(255, 255, 255, 0.72)',
    summaryBg: 'rgba(255, 252, 243, 0.96)',
    summaryBorder: '#8c7041',
    summaryHeading: '#6f4821',
    summaryText: '#25251f',
    rating: '#9b6b10',
    dialogBg: '#f8f4eb',
    dialogText: '#25251f',
    footer: 'rgba(37, 37, 31, 0.72)',
    musicBg: 'rgba(248, 244, 235, 0.98)',
    musicHeading: '#6f4821',
    musicText: '#25251f'
};

// classes: aceeași listă pe care useBackground o producea pentru <body>.
export function resolveTheme(classes) {
    const isLight = classes.includes('theme-light');
    const weatherClass = classes.find(name => name.startsWith('weather-'));
    const backgroundKey = weatherClass ?? (isLight ? 'theme-light' : 'manual-dark');
    return { ...(isLight ? light : dark), background: BACKGROUNDS[backgroundKey] };
}

export const ACCENT = '#ff3333';
// Echivalentul lui 'Palatino Linotype', Georgia, serif.
export const SERIF = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' });
