import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { music } from '../audio/music';
import { sfx } from '../audio/sfx';
import { SERIF } from '../theme/themes';
import { Choice } from './ui';

const TRACKS = {
    medieval: 'Ambient medieval',
    forest: 'Pădurea fermecată',
    mystery: 'Misterul nopții'
};

// Motorul audio continuă să ruleze în meniu, așa că starea inițială se citește din el.
export default function MusicControls({ theme }) {
    const [open, setOpen] = useState(false);
    const [isPlaying, setIsPlaying] = useState(music.isPlaying);
    const [track, setTrack] = useState(music.track);
    const [volume, setVolume] = useState(Math.round(music.volume * 100));
    const [status, setStatus] = useState(music.isPlaying
        ? `Coloană sonoră activă: ${TRACKS[music.track]}.`
        : 'Oprită. Apasă butonul pentru a asculta.');
    const [sfxEnabled, setSfxEnabled] = useState(sfx.enabled);

    async function toggleMusic() {
        try {
            await music.toggle();
            setIsPlaying(music.isPlaying);
            setStatus(music.isPlaying
                ? `Coloană sonoră activă: ${TRACKS[track]}.`
                : 'Coloana sonoră este oprită.');
        } catch (error) {
            setStatus('Telefonul nu a putut schimba redarea coloanei sonore.');
            console.error('Could not change background music playback.', error);
        }
    }

    function changeTrack(next) {
        music.selectTrack(next);
        setTrack(next);
        setStatus(music.isPlaying
            ? `Coloană sonoră activă: ${TRACKS[next]}.`
            : `Selectată: ${TRACKS[next]}. Apasă butonul pentru a asculta.`);
    }

    function changeVolume(next) {
        const rounded = Math.round(next);
        music.setVolume(rounded / 100);
        setVolume(rounded);
    }

    function toggleSfx() {
        sfx.setEnabled(!sfx.enabled);
        setSfxEnabled(sfx.enabled);
        sfx.select();
    }

    return (
        <>
            <Pressable
                accessibilityRole="button"
                accessibilityLabel="Muzică"
                accessibilityState={{ expanded: open }}
                onPress={() => setOpen(true)}
                style={[styles.summary, { backgroundColor: theme.musicBg }]}
            >
                <Text style={[styles.summaryText, { color: theme.musicHeading }]}>♫ Muzică</Text>
            </Pressable>
            <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
                <View style={styles.backdrop}>
                    {/* Fundalul este un strat separat, ca să nu preia gesturile din panou (ex. cursorul de volum). */}
                    <Pressable style={StyleSheet.absoluteFill} onPress={() => setOpen(false)} accessibilityLabel="Închide muzica" />
                    <View style={styles.panel}>
                        <Text style={styles.panelHeading}>♫ Muzică</Text>
                        <Choice title={isPlaying ? 'Oprește muzica' : 'Pornește muzica'} selected={isPlaying} onPress={toggleMusic} />
                        <Text style={styles.label}>Coloană sonoră</Text>
                        {Object.entries(TRACKS).map(([id, label]) => (
                            <Choice key={id} title={label} selected={track === id} onPress={() => changeTrack(id)} />
                        ))}
                        <Text style={styles.label}>Volum</Text>
                        <View style={styles.volumeRow}>
                            <Slider
                                style={styles.slider}
                                minimumValue={0}
                                maximumValue={100}
                                step={1}
                                value={volume}
                                onValueChange={changeVolume}
                                minimumTrackTintColor="#b28b50"
                                maximumTrackTintColor="#555"
                                thumbTintColor="#b28b50"
                                accessibilityLabel="Volum"
                            />
                            <Text style={styles.output}>{volume}%</Text>
                        </View>
                        <Text style={styles.status} accessibilityLiveRegion="polite">{status}</Text>
                        <Choice title={sfxEnabled ? 'Efecte sonore: pornite' : 'Efecte sonore: oprite'} selected={sfxEnabled} onPress={toggleSfx} />
                        <Choice title="Închide" onPress={() => setOpen(false)} />
                    </View>
                </View>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    summary: {
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: '#b28b50',
        borderRadius: 10
    },
    summaryText: { fontFamily: SERIF, fontWeight: '700' },
    backdrop: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.6)', justifyContent: 'center', alignItems: 'center', padding: 24 },
    panel: {
        width: '100%',
        maxWidth: 300,
        gap: 8,
        padding: 14,
        backgroundColor: 'rgba(15, 20, 17, 0.98)',
        borderWidth: 1,
        borderColor: '#b28b50',
        borderRadius: 10
    },
    panelHeading: { color: '#f0d8a6', fontFamily: SERIF, fontWeight: '700', fontSize: 18, marginBottom: 4 },
    label: { color: '#f1eadc', marginTop: 4 },
    volumeRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    slider: { flex: 1, height: 36 },
    output: { minWidth: 42, color: '#d0c4b2', textAlign: 'right' },
    status: { color: '#d0c4b2', fontSize: 13, lineHeight: 18 }
});
