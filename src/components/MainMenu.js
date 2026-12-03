import { useState } from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { menuArt } from '../data/avatars';
import RulesDialog from './RulesDialog';
import { Button } from './ui';

const ART_RATIO = 1536 / 2752; // înălțime / lățime
const MENU_BG = '#0a0f0d';

// Ca în versiunea web pe ecrane înguste: imaginea este mărită de 2,2 ori pe lățime
// (ca titlul să fie lizibil), aliniată sus, iar partea de jos se estompează în fundal.
export default function MainMenu({ onStart }) {
    const [rulesOpen, setRulesOpen] = useState(false);
    const { width, height } = useWindowDimensions();
    const portrait = height > width;
    const artWidth = portrait ? width * 2.2 : Math.max(width, height / ART_RATIO);
    const artHeight = artWidth * ART_RATIO;
    // Titlul din imagine se termină la circa 45% din înălțimea ei.
    const buttonsTop = Math.min(artHeight * 0.47, height - 160);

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
    buttons: { gap: 15, width: 220 }
});
