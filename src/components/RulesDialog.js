import { Modal, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { ACCENT } from '../theme/themes';
import { Button } from './ui';

// Spațiul ocupat de bara cu butonul „Am înțeles” de sub reguli.
const FOOTER_HEIGHT = 84;

export default function RulesDialog({ open, onClose }) {
    const { height } = useWindowDimensions();
    const compact = height < 760;
    // Limită fixă în pixeli: pe Android, maxHeight în procente nu oprește ScrollView-ul
    // să crească cât tot textul, iar atunci lista nu mai are ce derula.
    const listMaxHeight = Math.max(160, height * 0.85 - FOOTER_HEIGHT);

    return (
        <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
            <View style={styles.backdrop}>
                {/* Fundalul este un strat separat, în spatele ferestrei: o atingere pe el închide regulile. */}
                <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Închide regulile" />
                <View style={styles.dialog} accessibilityViewIsModal>
                    <ScrollView
                        style={{ maxHeight: listMaxHeight }}
                        contentContainerStyle={[styles.content, compact && styles.contentCompact]}
                        persistentScrollbar
                        showsVerticalScrollIndicator
                    >
                        <Text style={[styles.heading, compact && styles.headingCompact]} accessibilityRole="header">Reguli</Text>
                        {RULES.map(rule => (
                            <Text key={rule} style={[styles.text, compact && styles.textCompact]}>{rule}</Text>
                        ))}
                    </ScrollView>
                    <View style={styles.footer}>
                        <Button title="Am înțeles" onPress={onClose} />
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const RULES = [
    'Jocul are 5 cazuri, cu 3 până la 7 suspecți. Citește declarațiile și probele înainte să acuzi pe cineva.',
    'Inocenții spun adevărul. Killerul se ascunde printre săteni și are o declarație care contrazice probele. Găsește contradicția și selectează suspectul potrivit.',
    'Fiecare aliat are o abilitate diferită, utilizabilă o singură dată în cazul său. O acuzație greșită înseamnă că reiei cazul curent.',
    'În joc poți alege fundalul dinamic, bazat pe vremea locală, sau modul manual cu fundal luminos ori întunecat. Modul dinamic folosește locația doar după permisiunea telefonului și trimite coordonatele către Open-Meteo; jocul nu le salvează.',
    'Atinge o carte pentru a selecta un suspect, apoi folosește butoanele de sub probe pentru abilitate și acuzație.'
];

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16
    },
    dialog: {
        width: '100%',
        maxWidth: 520,
        backgroundColor: '#171717',
        borderWidth: 2,
        borderColor: ACCENT,
        borderRadius: 12,
        overflow: 'hidden'
    },
    content: { gap: 14, padding: 22 },
    contentCompact: { gap: 10, padding: 16 },
    heading: { color: '#ff5555', fontSize: 26, fontWeight: '700' },
    headingCompact: { fontSize: 22 },
    text: { color: '#fff', fontSize: 16, lineHeight: 24 },
    textCompact: { fontSize: 14, lineHeight: 20 },
    footer: {
        padding: 14,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.12)'
    }
});
