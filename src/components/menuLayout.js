// Calculul dimensiunilor pentru meniul principal, separat de componentă ca să poată fi testat.

export const ART_RATIO = 1536 / 2752; // înălțime / lățime
export const MAX_PORTRAIT_ART_WIDTH = 700;
export const MOBILE_ART_RATIO = 1536 / 1024; // imaginea verticală
export const PORTRAIT_GAP = 16;
export const PORTRAIT_PADDING = 8;
export const PORTRAIT_BUTTONS_HEIGHT = 120;

export function getMenuLayout(width, height, availableHeight = height, buttonsHeight = PORTRAIT_BUTTONS_HEIGHT) {
    const portrait = height > width;

    if (portrait) {
        // Păstrăm întreaga imagine verticală și rezervăm loc pentru butoane.
        const maxArtHeight = Math.max(0, availableHeight - buttonsHeight - PORTRAIT_GAP - 2 * PORTRAIT_PADDING);
        const artWidth = Math.min(width, MAX_PORTRAIT_ART_WIDTH, maxArtHeight / MOBILE_ART_RATIO);
        const artHeight = artWidth * MOBILE_ART_RATIO;
        return {
            portrait,
            art: { left: (width - artWidth) / 2, width: artWidth, height: artHeight },
            fade: artHeight * 0.12
        };
    }

    // Landscape: imaginea acoperă ecranul, iar butoanele stau sub titlu.
    const artWidth = Math.max(width, height / ART_RATIO);
    const artHeight = artWidth * ART_RATIO;
    return {
        portrait,
        art: { left: (width - artWidth) / 2, width: artWidth, height: artHeight },
        // Titlul din imagine se termină la circa 45% din înălțimea ei.
        buttonsTop: Math.min(artHeight * 0.47, height - 160)
    };
}

// Cât din lățimea imaginii se vede pe ecran (1 = toată).
export function visibleArtFraction(layout, screenWidth) {
    return Math.min(1, screenWidth / layout.art.width);
}
