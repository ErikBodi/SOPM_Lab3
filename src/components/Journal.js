import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SERIF } from '../theme/themes';
import { Reveal } from './ui';

export default function Journal({ entries, theme }) {
    const [open, setOpen] = useState(false);
    const listRef = useRef(null);

    useEffect(() => {
        if (open) {
            listRef.current?.scrollToEnd({ animated: false });
        }
    }, [entries.length, open]);

    return (
        <Reveal style={[styles.panel, { backgroundColor: theme.panelBg, borderColor: theme.panelBorder }]}>
            <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded: open }}
                onPress={() => setOpen(value => !value)}
                style={styles.summary}
            >
                <Text style={[styles.toggle, { color: theme.panelHeading }]}>{open ? '−' : '+'}</Text>
                <Text style={[styles.heading, { color: theme.panelHeading }]}>Jurnalul investigației</Text>
                <Text style={[styles.count, { color: theme.panelMuted }]}>
                    {entries.length} {entries.length === 1 ? 'înregistrare' : 'înregistrări'}
                </Text>
            </Pressable>
            {open && (
                <ScrollView
                    ref={listRef}
                    nestedScrollEnabled
                    style={[styles.log, { backgroundColor: theme.logBg }]}
                    contentContainerStyle={styles.logContent}
                    onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
                >
                    {entries.length === 0 && (
                        <Text style={{ color: theme.panelMuted }}>Jurnalul este gol. Acțiunile importante vor apărea aici.</Text>
                    )}
                    {entries.map((entry, index) => (
                        <View key={index} style={styles.item}>
                            <Text style={[styles.marker, { color: theme.panelHeading }]}>{index + 1}.</Text>
                            <Text style={[styles.entry, { color: theme.panelText }]}>{entry}</Text>
                        </View>
                    ))}
                </ScrollView>
            )}
        </Reveal>
    );
}

const styles = StyleSheet.create({
    panel: { width: '100%', paddingVertical: 12, paddingHorizontal: 14, borderWidth: 1, borderRadius: 8 },
    summary: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    toggle: { fontSize: 20, width: 16 },
    heading: { flex: 1, fontFamily: SERIF, fontSize: 17, fontWeight: '700' },
    count: { fontSize: 13 },
    log: { maxHeight: 190, marginTop: 12, borderRadius: 6 },
    logContent: { gap: 8, padding: 12 },
    item: { flexDirection: 'row', gap: 6 },
    marker: { minWidth: 22, textAlign: 'right', lineHeight: 20 },
    entry: { flex: 1, lineHeight: 20 }
});
