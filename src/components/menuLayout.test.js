import { describe, expect, it } from 'vitest';
import { ART_RATIO, PORTRAIT_GAP, getMenuLayout, visibleArtFraction } from './menuLayout';

// Dimensiuni reale (în puncte) ale unor telefoane și tablete.
const PHONES = [
    { name: 'Telefon mic (360x640)', width: 360, height: 640 },
    { name: 'Android (360x800)', width: 360, height: 800 },
    { name: 'iPhone 15 (393x852)', width: 393, height: 852 },
    { name: 'Pixel 8 Pro (412x915)', width: 412, height: 915 },
    { name: 'iPhone 15 Pro Max (430x932)', width: 430, height: 932 }
];

// Cele două butoane (~50px fiecare) plus spațiul de 15px dintre ele.
const BUTTONS_HEIGHT = 2 * 50 + 15;

// Formula veche: imaginea mărită de 2,2 ori pe lățime în portret.
function oldVisibleFraction(width) {
    return width / (width * 2.2);
}

describe('meniul principal pe telefon, în portret', () => {
    it.each(PHONES)('$name: imaginea se vede întreagă', ({ width, height }) => {
        const layout = getMenuLayout(width, height);

        expect(layout.portrait).toBe(true);
        expect(layout.art.width).toBe(width);
        expect(layout.art.left).toBe(0);
        expect(visibleArtFraction(layout, width)).toBe(1);
        // Înainte se vedea doar ~45% din lățimea imaginii.
        expect(oldVisibleFraction(width)).toBeCloseTo(0.45, 2);
    });

    it.each(PHONES)('$name: păstrează proporțiile imaginii', ({ width, height }) => {
        const { art } = getMenuLayout(width, height);
        expect(art.height / art.width).toBeCloseTo(ART_RATIO, 5);
    });

    it.each(PHONES)('$name: imaginea și butoanele încap pe ecran', ({ width, height }) => {
        const { art } = getMenuLayout(width, height);
        const contentHeight = art.height + PORTRAIT_GAP + BUTTONS_HEIGHT;
        expect(contentHeight).toBeLessThanOrEqual(height);
    });

    it('pe tabletă imaginea nu depășește 700px și rămâne centrată', () => {
        const layout = getMenuLayout(820, 1180);
        expect(layout.art.width).toBe(700);
        expect(layout.art.left).toBe(60);
    });
});

describe('meniul principal în landscape', () => {
    it('imaginea acoperă tot ecranul, iar butoanele rămân pe ecran', () => {
        const width = 852;
        const height = 393;
        const layout = getMenuLayout(width, height);

        expect(layout.portrait).toBe(false);
        expect(layout.art.width).toBeGreaterThanOrEqual(width);
        expect(layout.art.height).toBeGreaterThanOrEqual(height);
        expect(layout.buttonsTop + BUTTONS_HEIGHT).toBeLessThanOrEqual(height);
    });
});
