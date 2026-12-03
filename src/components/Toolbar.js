import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ACCENT } from '../theme/themes';
import MusicControls from './MusicControls';
import { Choice } from './ui';

function BackgroundControls({ background }) {
    const { mode, manualTheme, selectDynamic, selectManual } = background;
    const [open, setOpen] = useState(false);

    return (
        <View accessibilityLabel="Fundalul jocului">
            <View style={styles.row}>
                <Choice
                    title="Dinamic"
                    accessibilityLabel="Fundal dinamic, folosește vremea locală"
                    selected={mode === 'dynamic'}
                    onPress={() => {
                        setOpen(false);
                        selectDynamic();
                    }}
                />
                <Choice
                    title={open ? 'Manual ▴' : 'Manual ▾'}
                    selected={mode === 'manual'}
                    onPress={() => {
                        setOpen(mode !== 'manual' || !open);
                        selectManual(manualTheme);
                    }}
                />
            </View>
            {open && (
                <View style={styles.dropdown}>
                    {[['light', 'Luminos'], ['dark', 'Întunecat']].map(([theme, label]) => (
                        <Choice
                            key={theme}
                            title={label}
                            selected={manualTheme === theme}
                            onPress={() => {
                                setOpen(false);
                                selectManual(theme);
                            }}
                        />
                    ))}
                </View>
            )}
        </View>
    );
}

export default function Toolbar({ background, onBack }) {
    return (
        <View style={styles.toolbar}>
            <View style={styles.row}>
                <Choice title="← Meniu" accessibilityLabel="Înapoi la meniu" onPress={onBack} />
                <MusicControls theme={background.theme} />
            </View>
            <BackgroundControls background={background} />
        </View>
    );
}

const styles = StyleSheet.create({
    toolbar: {
        width: '100%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 8,
        padding: 8,
        backgroundColor: 'rgba(0, 0, 0, 0.78)',
        borderWidth: 2,
        borderColor: ACCENT,
        borderRadius: 10
    },
    row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    dropdown: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 8,
        padding: 8,
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        borderWidth: 1,
        borderColor: ACCENT,
        borderRadius: 10
    }
});
