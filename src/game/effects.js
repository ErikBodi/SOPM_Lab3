// Efecte vizuale de scurtă durată. În loc să adauge elemente în <body>, ca pe web,
// trimit evenimente către <FxOverlay />, care desenează peste tot ecranul.
import { AccessibilityInfo } from 'react-native';

let reduceMotion = false;
AccessibilityInfo.isReduceMotionEnabled?.().then(value => {
    reduceMotion = value;
}).catch(() => {});
AccessibilityInfo.addEventListener?.('reduceMotionChanged', value => {
    reduceMotion = value;
});

export const prefersReducedMotion = () => reduceMotion;

// Registrul cărților afișate, ca să putem afla unde se află pe ecran.
const cardRefs = new Map();

export function registerCard(id, ref) {
    if (ref) {
        cardRefs.set(id, ref);
    } else {
        cardRefs.delete(id);
    }
}

export function measureCard(id) {
    return new Promise(resolve => {
        const node = cardRefs.get(id);
        if (!node?.measureInWindow) {
            resolve(null);
            return;
        }
        node.measureInWindow((x, y, width, height) => resolve({ x, y, width, height }));
    });
}

const listeners = new Set();

export function subscribeFx(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

const emit = event => listeners.forEach(listener => listener(event));

export function flashScreen(kind) {
    emit({ type: 'flash', kind });
}

export async function burstEmbers(cardId, { count = 28, palette = ['#ff3333', '#ff7a45', '#ffc46b'] } = {}) {
    if (prefersReducedMotion()) {
        return;
    }
    const rect = await measureCard(cardId);
    if (!rect) {
        return;
    }
    emit({
        type: 'embers',
        x: rect.x + rect.width / 2,
        y: rect.y + rect.height / 2,
        count,
        palette
    });
}
