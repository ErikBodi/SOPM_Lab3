// Calculul dimensiunilor pentru meniul principal, separat de componentă ca să poată fi testat.

export const ART_RATIO = 1536 / 2752; // înălțime / lățime
export const MAX_PORTRAIT_ART_WIDTH = 700;
export const PORTRAIT_GAP = 32;

export function getMenuLayout(width, height) {
    const portrait = height > width;

    if (portrait) {
        // Imaginea încape întreagă pe lățime; butoanele stau dedesubt.
        const artWidth = Math.min(width, MAX_PORTRAIT_ART_WIDTH);
        const artHeight = artWidth * ART_RATIO;
        return {
            portrait,
            art: { left: (width - artWidth) / 2, width: artWidth, height: artHeight },
            fade: artHeight * 0.18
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
