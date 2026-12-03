import { StyleSheet, Text, View } from 'react-native';
import { getSummary } from '../game/gameReducer';
import { SERIF } from '../theme/themes';
import { Reveal } from './ui';

export default function GameSummary({ state, theme }) {
    const { total, score, stars } = getSummary(state);
    const { mistakes, abilitiesUsed, bonuses } = state;
    const rows = [
        ['Cazuri rezolvate', `${total}/${total}`],
        ['Acuzații greșite', `${mistakes}`],
        ['Abilități folosite', `${abilitiesUsed} ${abilitiesUsed === 1 ? 'dată' : 'ori'}`],
        ['Bonus pentru abilități păstrate', bonuses === 1 ? '+1 punct' : `+${bonuses} puncte`]
    ];

    return (
        <Reveal style={[styles.panel, { backgroundColor: theme.summaryBg, borderColor: theme.summaryBorder }]}>
            <Text style={[styles.heading, { color: theme.summaryHeading }]} accessibilityRole="header">Raportul investigației</Text>
            <Text style={[styles.rating, { color: theme.rating }]} accessibilityLabel={`Rating final: ${stars} din ${total} stele`}>
                {'★'.repeat(stars)}{'☆'.repeat(total - stars)} {stars}/{total}
            </Text>
            <Text style={[styles.score, { color: theme.summaryText }]}>Scor final: {score}/{total * 2}</Text>
            {rows.map(([label, value]) => (
                <View key={label} style={styles.row}>
                    <Text style={[styles.bullet, { color: theme.panelHeading }]}>•</Text>
                    <Text style={[styles.item, { color: theme.summaryText }]}>
                        {label}: <Text style={styles.strong}>{value}</Text>
                    </Text>
                </View>
            ))}
        </Reveal>
    );
}

const styles = StyleSheet.create({
    panel: { width: '100%', gap: 10, paddingVertical: 18, paddingHorizontal: 20, borderWidth: 1, borderRadius: 10 },
    heading: { fontFamily: SERIF, fontSize: 22, fontWeight: '700' },
    rating: { fontSize: 24, letterSpacing: 1.5 },
    score: { fontSize: 18, fontWeight: '700' },
    row: { flexDirection: 'row', gap: 8 },
    bullet: { lineHeight: 22 },
    item: { flex: 1, lineHeight: 22 },
    strong: { fontWeight: '700' }
});
