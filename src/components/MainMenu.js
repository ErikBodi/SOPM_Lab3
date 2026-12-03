import { useState } from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
<<<<<<< Updated upstream
import { menuArt } from '../data/avatars';
=======
import { menuArt, menuArtMobile } from '../data/avatars';
import { PORTRAIT_GAP, PORTRAIT_PADDING, PORTRAIT_BUTTONS_HEIGHT, getMenuLayout } from './menuLayout';
>>>>>>> Stashed changes
import RulesDialog from './RulesDialog';
import { Button } from './ui';

const ART_RATIO = 1536 / 2752; // înălțime / lățime
const MENU_BG = '#0a0f0d';

// Ca în versiunea web pe ecrane înguste: imaginea este mărită de 2,2 ori pe lățime
// (ca titlul să fie lizibil), aliniată sus, iar partea de jos se estompează în fundal.
export default function MainMenu({ onStart }) {
    const [rulesOpen, setRulesOpen] = useState(false);
    const { width, height } = useWindowDimensions();
<<<<<<< Updated upstream
    const portrait = height > width;
    const artWidth = portrait ? width * 2.2 : Math.max(width, height / ART_RATIO);
    const artHeight = artWidth * ART_RATIO;
    // Titlul din imagine se termină la circa 45% din înălțimea ei.
    const buttonsTop = Math.min(artHeight * 0.47, height - 160);
=======
    const [menuHeight, setMenuHeight] = useState(null);
    const [buttonsHeight, setButtonsHeight] = useState(PORTRAIT_BUTTONS_HEIGHT);
    const layout = getMenuLayout(width, height, menuHeight ?? Math.max(0, height - 90), buttonsHeight);
    const { art } = layout;

    const buttons = (
        <View style={styles.buttons} onLayout={event => setButtonsHeight(event.nativeEvent.layout.height)}>
            <Button title="START JOC" onPress={onStart} />
            <Button title="REGULI" onPress={() => setRulesOpen(true)} />
        </View>
    );

    if (layout.portrait) {
        // Folosim ilustrația verticală pe telefon și în browserul îngust.
        // Dimensiunea reală a meniului exclude footerul și zonele de siguranță.
        return (
            <View style={[styles.screen, styles.portrait]} onLayout={event => setMenuHeight(event.nativeEvent.layout.height)}>
                <View style={{ width: art.width, height: art.height }}>
                    <Image source={menuArtMobile} resizeMode="contain" accessibilityIgnoresInvertColors style={{ width: art.width, height: art.height }} />
                    <LinearGradient
                        pointerEvents="none"
                        colors={['transparent', MENU_BG]}
                        style={[styles.fade, { bottom: 0, height: layout.fade }]}
                    />
                </View>
                {buttons}
                <RulesDialog open={rulesOpen} onClose={() => setRulesOpen(false)} />
            </View>
        );
    }
>>>>>>> Stashed changes

    return (
        <View style={styles.screen}>
            <Image
                source={menuArt}
                accessibilityIgnoresInvertColors
                style={{ position: 'absolute', top: 0, left: (width - artWidth) / 2, width: artWidth, height: artHeight }}
            />
            <LinearGradient
                pointerEvents="none"
                colors={['transparent', MENU_BG]}
                style={{ position: 'absolute', left: 0, right: 0, top: artHeight * 0.72, height: artHeight * 0.28 + 2 }}
            />
            <View style={[styles.buttons, { marginTop: buttonsTop }]}>
                <Button title="START JOC" onPress={onStart} />
                <Button title="REGULI" onPress={() => setRulesOpen(true)} />
            </View>
            <RulesDialog open={rulesOpen} onClose={() => setRulesOpen(false)} />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: MENU_BG, alignItems: 'center', overflow: 'hidden' },
<<<<<<< Updated upstream
=======
    portrait: { justifyContent: 'center', gap: PORTRAIT_GAP, paddingVertical: PORTRAIT_PADDING },
    fade: { position: 'absolute', left: 0, right: 0 },
>>>>>>> Stashed changes
    buttons: { gap: 15, width: 220 }
});
