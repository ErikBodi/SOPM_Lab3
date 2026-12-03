import { useEffect, useRef } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useBackground } from './src/background/useBackground';
import FxOverlay from './src/components/FxOverlay';
import GameScreen from './src/components/GameScreen';
import MainMenu from './src/components/MainMenu';
import { useGame } from './src/game/useGame';

function Game() {
    const game = useGame();
    const inGame = game.state.screen === 'game';
    const background = useBackground({ active: inGame, gameId: game.state.gameId });
    const { theme } = background;
    const scrollRef = useRef(null);

    useEffect(() => {
        scrollRef.current?.scrollTo({ y: 0, animated: true });
    }, [inGame, game.state.level]);

    if (!inGame) {
        return (
            <View style={[styles.fill, styles.menu]}>
                <StatusBar style="light" />
                <SafeAreaView style={styles.fill}>
                    <MainMenu onStart={game.start} />
                    <Footer color="rgba(255, 255, 255, 0.72)" />
                </SafeAreaView>
            </View>
        );
    }

    return (
        <LinearGradient colors={theme.background} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.fill}>
            <StatusBar style={theme.light ? 'dark' : 'light'} />
            <SafeAreaView style={styles.fill} edges={['top', 'left', 'right']}>
                <ScrollView ref={scrollRef} contentContainerStyle={styles.scroll}>
                    {game.currentCase && <GameScreen game={game} background={background} />}
                    <Footer color={theme.footer} />
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
}

function Footer({ color }) {
    return <Text style={[styles.footer, { color }]}>Demon Bluff · versiunea 1.6.0</Text>;
}

export default function App() {
    return (
        <SafeAreaProvider>
            <View style={styles.fill}>
                <Game />
                <FxOverlay />
            </View>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    fill: { flex: 1, backgroundColor: 'transparent' },
    menu: { backgroundColor: '#0a0f0d' },
    scroll: { paddingBottom: 32 },
    footer: { fontSize: 12, textAlign: 'center', paddingVertical: 10 }
});
