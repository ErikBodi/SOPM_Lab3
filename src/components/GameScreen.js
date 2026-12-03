import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { abilityInstructions } from '../data/cases';
import { canUseAbility, getSolvedCount, isCardSelected, isLastLevel } from '../game/gameReducer';
import { SERIF } from '../theme/themes';
import GameSummary from './GameSummary';
import Journal from './Journal';
import SuspectCard from './SuspectCard';
import Toolbar from './Toolbar';
import { Button, Reveal } from './ui';

const CARD_GAP = 12;

function abilityLabel(ally, abilityUsed) {
    if (abilityUsed) {
        return `Abilitatea lui ${ally.name} folosită`;
    }
    return ally.abilityType === 'pair'
        ? `Folosește abilitatea lui ${ally.name} (2 suspecți)`
        : `Folosește abilitatea lui ${ally.name}`;
}

function roundActionLabel(state) {
    if (!state.accusation.correct) {
        return 'Reîncearcă nivelul';
    }
    return isLastLevel(state) ? 'Joacă din nou' : 'Următorul caz';
}

function AllyCard({ ally, theme }) {
    return (
        <Reveal style={[styles.panel, { backgroundColor: theme.panelBg, borderColor: theme.panelBorder }]}>
            <View style={styles.allyHeader}>
                <Text style={[styles.allyLabel, { color: theme.panelMuted }]}>ALIAT ÎN ACEST CAZ</Text>
                <Text style={[styles.allyName, { color: theme.panelHeading }]}>{ally.name}</Text>
                <Text style={[styles.panelText, { color: theme.panelText }]}>{ally.role}</Text>
            </View>
            <Text style={[styles.panelText, { color: theme.panelText }]}>{ally.ability}</Text>
        </Reveal>
    );
}

function EvidencePanel({ currentCase, clueRevealed }) {
    return (
        <Reveal style={styles.evidence}>
            <Text style={styles.evidenceHeading}>Probe cunoscute</Text>
            <Text style={styles.evidenceText}>
                {currentCase.evidence}
                {clueRevealed && ` Indiciu din arhivă: ${currentCase.extraClue}`}
            </Text>
        </Reveal>
    );
}

function CaseProgress({ solved, total, theme }) {
    return (
        <View style={styles.progressRow}>
            <Text style={[styles.progressText, { color: theme.progressText }]}>Progresul cazurilor</Text>
            <View
                style={styles.progressTrack}
                accessibilityRole="progressbar"
                accessibilityLabel="Cazuri rezolvate"
                accessibilityValue={{ min: 0, max: total, now: solved }}
            >
                <View style={[styles.progressFill, { width: `${(solved / total) * 100}%` }]} />
            </View>
            <Text style={[styles.progressText, { color: theme.progressText }]}>{solved} din {total}</Text>
        </View>
    );
}

export default function GameScreen({ game, background }) {
    const { state, currentCase } = game;
    const { theme } = background;
    const { ally, suspects } = currentCase;
    const solved = getSolvedCount(state);
    const total = state.cases.length;
    const orderedSuspects = (state.suspectOrder ?? []).map(id => suspects.find(suspect => suspect.id === id));
    const gameFinished = state.accusation?.correct && isLastLevel(state);

    // Grila de cărți: 2 coloane pe telefon, mai multe pe tabletă.
    const { width } = useWindowDimensions();
    const contentWidth = Math.min(width, 1050) - 32;
    const columns = Math.max(2, Math.floor((contentWidth + CARD_GAP) / (190 + CARD_GAP)));
    const cardWidth = (contentWidth - CARD_GAP * (columns - 1)) / columns;

    const statusColor = state.status.tone === 'success' ? theme.success
        : state.status.tone === 'danger' ? theme.danger : theme.panelText;

    return (
        <View style={styles.screen}>
            <Toolbar background={background} onBack={game.backToMenu} />

            <Text style={[styles.heading, { color: theme.heading }, !theme.light && styles.headingShadow]} accessibilityRole="header">
                Investighează satul
            </Text>
            <Text style={[styles.level, { color: theme.level }]} accessibilityLiveRegion="polite">
                Nivelul {state.level} din {total} · {currentCase.title}
            </Text>
            {!!background.message && (
                <Text style={[styles.weather, { color: theme.weather }]} accessibilityLiveRegion="polite">{background.message}</Text>
            )}
            <CaseProgress solved={solved} total={total} theme={theme} />
            <Text style={[styles.intro, { color: theme.intro }]}>{currentCase.intro}</Text>

            <AllyCard key={`ally-${state.roundId}`} ally={ally} theme={theme} />

            <View style={styles.cards}>
                {orderedSuspects.map((suspect, index) => (
                    <SuspectCard
                        key={`${state.roundId}-${suspect.id}`}
                        style={{ width: cardWidth }}
                        suspect={suspect}
                        index={index}
                        selected={isCardSelected(state, suspect.id)}
                        cleared={state.clearedIds.includes(suspect.id)}
                        locked={state.accusation !== null}
                        accusation={state.accusation?.id === suspect.id ? state.accusation : null}
                        fx={state.cardFx[suspect.id]}
                        onSelect={() => game.select(suspect.id)}
                        onFxEnd={() => game.clearCardFx(suspect.id)}
                    />
                ))}
            </View>

            <EvidencePanel key={`evidence-${state.roundId}`} currentCase={currentCase} clueRevealed={state.clueRevealed} />
            <Journal entries={state.journal} theme={theme} />

            <View style={[styles.panel, { backgroundColor: theme.panelBg, borderColor: theme.panelBorder }]}>
                <Text style={[styles.status, { color: statusColor }]} accessibilityLiveRegion="polite">{state.status.text}</Text>
            </View>
            <Text style={[styles.instructions, { color: theme.instructions }]}>{abilityInstructions[ally.abilityType]}</Text>
            <View style={styles.actions}>
                <Button
                    title={abilityLabel(ally, state.abilityUsed)}
                    disabled={!canUseAbility(state)}
                    onPress={game.activateAbility}
                    textStyle={styles.actionText}
                />
                <Button
                    title="Acuză suspectul selectat"
                    disabled={!state.selectedId || state.accusation !== null}
                    onPress={game.accuse}
                    textStyle={styles.actionText}
                />
                {state.accusation && (
                    <Button title={roundActionLabel(state)} onPress={game.advance} textStyle={styles.actionText} />
                )}
            </View>

            {gameFinished && <GameSummary state={state} theme={theme} />}
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { width: '100%', maxWidth: 1050, alignSelf: 'center', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 12 },
    heading: { fontFamily: SERIF, fontSize: 30, letterSpacing: 1, textAlign: 'center', marginTop: 4 },
    headingShadow: { textShadowColor: 'rgba(0, 0, 0, 0.7)', textShadowRadius: 12, textShadowOffset: { width: 0, height: 2 } },
    level: { fontFamily: SERIF, fontSize: 18, fontWeight: '700', textAlign: 'center' },
    weather: { fontSize: 14, textAlign: 'center' },
    progressRow: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: 10 },
    progressText: { fontSize: 13 },
    progressTrack: { flex: 1, height: 12, borderRadius: 6, backgroundColor: 'rgba(255, 255, 255, 0.18)', overflow: 'hidden' },
    progressFill: { height: '100%', backgroundColor: '#67b99a' },
    intro: { textAlign: 'center', lineHeight: 22, fontSize: 15 },
    panel: { width: '100%', paddingVertical: 10, paddingHorizontal: 16, borderWidth: 1, borderRadius: 10, gap: 4 },
    panelText: { lineHeight: 20 },
    allyHeader: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 12 },
    allyLabel: { fontSize: 12, letterSpacing: 0.8 },
    allyName: { fontFamily: SERIF, fontSize: 18, fontWeight: '700' },
    cards: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', gap: CARD_GAP, marginVertical: 6 },
    evidence: {
        width: '100%',
        paddingVertical: 16,
        paddingHorizontal: 20,
        backgroundColor: 'rgba(237, 227, 204, 0.96)',
        borderLeftWidth: 4,
        borderLeftColor: '#b28b50',
        borderRadius: 6
    },
    evidenceHeading: { fontFamily: SERIF, fontSize: 18, fontWeight: '700', color: '#6f4821', marginBottom: 8 },
    evidenceText: { color: '#29251d', lineHeight: 22 },
    status: { fontSize: 16, lineHeight: 23 },
    instructions: { textAlign: 'center' },
    actions: { width: '100%', gap: 12 },
    actionText: { fontSize: 17 }
});
