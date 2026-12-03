import { useState } from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { menuArt } from '../data/avatars';
import { PORTRAIT_GAP, getMenuLayout } from './menuLayout';
import RulesDialog from './RulesDialog';
import { Button } from './ui';

const MENU_BG = '#0a0f0d';

export default function MainMenu({ onStart }) {
    const [rulesOpen, setRulesOpen] = useState(false);
    const { width, height } = useWindowDimensions();
    const layout = getMenuLayout(width, height);
    const { art } = layout;

    const buttons = (
        <View style={styles.buttons}>
            <Button title="START JOC" onPress={onStart} />
            <Button title="REGULI" onPress={() => setRulesOpen(true)} />
        </View>
    );

    if (layout.portrait) {
        // Pe telefon în portret imaginea încape întreagă pe lățime, cu marginile
        // de sus și de jos estompate în fundal; butoanele stau dedesubt.
        return (
            <View style={[styles.screen, styles.portrait]}>
                <View style={{ width: art.width, height: art.height }}>
                    <Image source={menuArt} accessibilityIgnoresInvertColors style={{ width: art.width, height: art.height }} />
                    <LinearGradient
                        pointerEvents="none"
                        colors={[MENU_BG, 'transparent']}
                        style={[styles.fade, { top: 0, height: layout.fade }]}
                    />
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

    return (
        <View style={styles.screen}>
            <Image
                source={menuArt}
                accessibilityIgnoresInvertColors
                style={{ position: 'absolute', top: 0, left: art.left, width: art.width, height: art.height }}
            />
            <LinearGradient
                pointerEvents="none"
                colors={['transparent', MENU_BG]}
                style={{ position: 'absolute', left: 0, right: 0, top: art.height * 0.72, height: art.height * 0.28 + 2 }}
            />
            <View style={{ marginTop: layout.buttonsTop }}>{buttons}</View>
            <RulesDialog open={rulesOpen} onClose={() => setRulesOpen(false)} />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: MENU_BG, alignItems: 'center', overflow: 'hidden' },
    portrait: { justifyContent: 'center', gap: PORTRAIT_GAP },
    fade: { position: 'absolute', left: 0, right: 0 },
    buttons: { gap: 15, width: 220 }
});
