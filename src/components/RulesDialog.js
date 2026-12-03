import { Modal, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { ACCENT } from '../theme/themes';
import { Button } from './ui';

export default function RulesDialog({ open, onClose }) {
    const { height } = useWindowDimensions();
    const dialogHeight = Math.min(height * 0.85, 560);

    return (
        <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
            <View style={styles.backdrop}>
                {/* Fundalul este separat de dialog, astfel încât nu preia gesturile de scroll. */}
                <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityRole="button" accessibilityLabel="Închide regulile" />
                <View style={[styles.dialog, { height: dialogHeight }]} accessibilityViewIsModal>
                    <Text style={styles.heading} accessibilityRole="header">Reguli</Text>
                    <ScrollView
                        style={styles.scroll}
                        contentContainerStyle={styles.content}
                        showsVerticalScrollIndicator
                    >
                        <Text style={styles.text}>Jocul are 5 cazuri, cu 3 până la 7 suspecți. Citește declarațiile și probele înainte să acuzi pe cineva.</Text>
                        <Text style={styles.text}>Inocenții spun adevărul. Killerul se ascunde printre săteni și are o declarație care contrazice probele. Găsește contradicția și selectează suspectul potrivit.</Text>
                        <Text style={styles.text}>Fiecare aliat are o abilitate diferită, utilizabilă o singură dată în cazul său. O acuzație greșită înseamnă că reiei cazul curent.</Text>
                        <Text style={styles.text}>În joc poți alege fundalul dinamic, bazat pe vremea locală, sau modul manual cu fundal luminos ori întunecat. Modul dinamic folosește locația doar după permisiunea telefonului și trimite coordonatele către Open-Meteo; jocul nu le salvează.</Text>
                        <Text style={styles.text}>Atinge o carte pentru a selecta un suspect, apoi folosește butoanele de sub probe pentru abilitate și acuzație.</Text>
                    </ScrollView>
                    <View style={styles.actions}>
                        <Button title="Am înțeles" onPress={onClose} />
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20
    },
    dialog: {
        width: '100%',
        maxWidth: 520,
        maxHeight: '100%',
        backgroundColor: '#171717',
        borderWidth: 2,
        borderColor: ACCENT,
        borderRadius: 12,
        overflow: 'hidden'
    },
    scroll: { flex: 1, minHeight: 0 },
    content: { gap: 16, paddingHorizontal: 24, paddingVertical: 12 },
    heading: { color: '#ff5555', fontSize: 26, fontWeight: '700', paddingHorizontal: 24, paddingTop: 16, paddingBottom: 8 },
    actions: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16 },
    text: { color: '#fff', fontSize: 16, lineHeight: 24 }
});
