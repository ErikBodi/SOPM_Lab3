import { describe, expect, it } from 'vitest';
import { ART_RATIO, MOBILE_ART_RATIO, MAX_PORTRAIT_ART_WIDTH, PORTRAIT_GAP, PORTRAIT_PADDING, PORTRAIT_BUTTONS_HEIGHT, getMenuLayout, visibleArtFraction } from './menuLayout';

// Dimensiuni în puncte; rezervăm 90 de puncte pentru footer și safe area.
const PHONES = [
    { name: 'Telefon mic (360x640)', width: 360, height: 640 },
    { name: 'Android (360x800)', width: 360, height: 800 },
    { name: 'iPhone 15 (393x852)', width: 393, height: 852 },
    { name: 'Pixel 8 Pro (412x915)', width: 412, height: 915 },
    { name: 'iPhone 15 Pro Max (430x932)', width: 430, height: 932 }
];

const BUTTONS_HEIGHT = PORTRAIT_BUTTONS_HEIGHT;
const contentHeight = art => art.height + PORTRAIT_GAP + 2 * PORTRAIT_PADDING + BUTTONS_HEIGHT;

describe('meniul principal pe telefon, în portret', () => {
    it.each(PHONES)('$name: imaginea se vede întreagă și centrată', ({ width, height }) => {
        const layout = getMenuLayout(width, height, height - 90);
        expect(layout.portrait).toBe(true);
        expect(layout.art.width).toBeGreaterThan(0);
        expect(layout.art.width).toBeLessThanOrEqual(width);
        expect(layout.art.left).toBeCloseTo((width - layout.art.width) / 2);
        expect(visibleArtFraction(layout, width)).toBe(1);
    });

    it.each(PHONES)('$name: păstrează proporțiile imaginii verticale', ({ width, height }) => {
        const { art } = getMenuLayout(width, height, height - 90);
        expect(art.height / art.width).toBeCloseTo(MOBILE_ART_RATIO, 5);
    });

    it.each(PHONES)('$name: imaginea și butoanele încap în zona disponibilă', ({ width, height }) => {
        const { art } = getMenuLayout(width, height, height - 90);
        expect(contentHeight(art)).toBeLessThanOrEqual(height - 90 + 0.001);
    });

    it('reduce imaginea când butoanele au nevoie de mai mult spațiu', () => {
        const normal = getMenuLayout(360, 640, 550, 120);
        const larger = getMenuLayout(360, 640, 550, 180);
        expect(larger.art.height).toBeLessThan(normal.art.height);
        expect(larger.art.height + 180 + PORTRAIT_GAP + 2 * PORTRAIT_PADDING).toBeLessThanOrEqual(550);
    });

    it('pe tabletă imaginea nu depășește 700px și rămâne centrată', () => {
        const layout = getMenuLayout(820, 1400, 1310);
        expect(layout.art.width).toBe(MAX_PORTRAIT_ART_WIDTH);
        expect(layout.art.left).toBe(60);
    });
});

describe('meniul principal în landscape', () => {
    it('păstrează imaginea originală și butoanele pe ecran', () => {
        const width = 852;
        const height = 393;
        const layout = getMenuLayout(width, height);
        expect(layout.portrait).toBe(false);
        expect(layout.art.width).toBeGreaterThanOrEqual(width);
        expect(layout.art.height).toBeGreaterThanOrEqual(height);
        expect(layout.art.height / layout.art.width).toBeCloseTo(ART_RATIO, 5);
        expect(layout.buttonsTop + BUTTONS_HEIGHT).toBeLessThanOrEqual(height);
    });
});
