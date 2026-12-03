import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { avatars } from '../data/avatars';
import { prefersReducedMotion, registerCard } from '../game/effects';
import { ACCENT, SERIF } from '../theme/themes';

const FLIP_MIDPOINT_MS = 350;
const DEAL_DELAY_MS = 80;

// Rulează animația corespunzătoare clasei din cardFx și anunță când s-a terminat.
function useCardFx(fx, onFxEnd) {
    const shake = useState(() => new Animated.Value(0))[0];
    const flip = useState(() => new Animated.Value(0))[0];
    const ring = useState(() => new Animated.Value(1))[0];
    const onFxEndRef = useRef(onFxEnd);
    useEffect(() => {
        onFxEndRef.current = onFxEnd;
    });

    useEffect(() => {
        if (!fx) {
            return;
        }
        const done = () => onFxEndRef.current();
        if (prefersReducedMotion()) {
            done();
            return;
        }
        let animation;
        if (fx === 'shake') {
            shake.setValue(0);
            animation = Animated.timing(shake, { toValue: 1, duration: 500, easing: Easing.inOut(Easing.ease), useNativeDriver: true });
        } else if (fx === 'flipping') {
            flip.setValue(0);
            animation = Animated.timing(flip, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true });
        } else {
            ring.setValue(0);
            animation = Animated.timing(ring, { toValue: 1, duration: 1100, easing: Easing.out(Easing.quad), useNativeDriver: true });
        }
        animation.start(done);
        return () => animation.stop();
    }, [fx, shake, flip, ring]);

    const transform = [
        { perspective: 900 },
        {
            translateX: shake.interpolate({
                inputRange: [0, 0.15, 0.35, 0.55, 0.75, 1],
                outputRange: [0, -9, 8, -6, 4, 0]
            })
        },
        {
            rotateZ: shake.interpolate({
                inputRange: [0, 0.15, 0.35, 0.55, 0.75, 1],
                outputRange: ['0deg', '-1.5deg', '1.5deg', '-1deg', '0deg', '0deg']
            })
        },
        { rotateY: flip.interpolate({ inputRange: [0, 0.5, 1], outputRange: ['0deg', '90deg', '0deg'] }) },
        { scale: flip.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.06, 1] }) }
    ];
    return { transform, ring };
}

export default function SuspectCard({ suspect, index, selected, cleared, locked, accusation, fx, onSelect, onFxEnd, style }) {
    const [killerRevealed, setKillerRevealed] = useState(false);
    const isCorrectAccusation = accusation?.correct === true;
    const isWrongAccusation = accusation?.correct === false;
    const { transform, ring } = useCardFx(fx, onFxEnd);

    // Cărțile apar pe rând, ca împărțite dintr-un pachet.
    const deal = useState(() => new Animated.Value(prefersReducedMotion() ? 1 : 0))[0];
    useEffect(() => {
        Animated.timing(deal, { toValue: 1, duration: 450, delay: index * DEAL_DELAY_MS, useNativeDriver: true }).start();
    }, [deal, index]);

    // Selecția „respiră” ușor, ca o lumânare.
    const glow = useState(() => new Animated.Value(0))[0];
    useEffect(() => {
        if (!selected || locked || prefersReducedMotion()) {
            glow.setValue(0);
            return undefined;
        }
        const loop = Animated.loop(Animated.sequence([
            Animated.timing(glow, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
            Animated.timing(glow, { toValue: 0, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true })
        ]));
        loop.start();
        return () => loop.stop();
    }, [selected, locked, glow]);

    // Fața cu demonul apare la jumătatea răsturnării, când cartea este „pe muchie”.
    useEffect(() => {
        if (!isCorrectAccusation) {
            return undefined;
        }
        const timer = setTimeout(() => setKillerRevealed(true), prefersReducedMotion() ? 0 : FLIP_MIDPOINT_MS);
        return () => clearTimeout(timer);
    }, [isCorrectAccusation]);

    // Ștampila apare mărită și „cade” pe carte.
    const stamp = useState(() => new Animated.Value(0))[0];
    useEffect(() => {
        if (killerRevealed) {
            Animated.spring(stamp, { toValue: 1, friction: 5, tension: 120, useNativeDriver: true }).start();
        }
    }, [killerRevealed, stamp]);

    const ringColor = fx === 'ability-hit-danger' ? 'rgba(255, 51, 51, 0.95)' : 'rgba(76, 200, 140, 0.9)';
    const showRing = fx === 'ability-hit-safe' || fx === 'ability-hit-danger';

    return (
        <Animated.View
            style={[style, {
                opacity: deal,
                transform: [{ translateY: deal.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }]
            }]}
        >
            {showRing && (
                <Animated.View
                    pointerEvents="none"
                    style={[styles.ring, {
                        borderColor: ringColor,
                        opacity: ring.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
                        transform: [{ scale: ring.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] }) }]
                    }]}
                />
            )}
            {selected && !locked && (
                <Animated.View pointerEvents="none" style={[styles.selectedGlow, { opacity: glow }]} />
            )}
            <Animated.View style={{ transform: killerRevealed ? [...transform, { scale: 1.03 }] : transform }}>
            <Pressable
                ref={node => registerCard(suspect.id, node)}
                accessibilityRole="button"
                accessibilityState={{ selected, disabled: locked || cleared }}
                accessibilityLabel={`${suspect.name}, ${suspect.role}${cleared ? ', inocent confirmat' : ''}`}
                disabled={locked || cleared}
                onPress={onSelect}
                style={({ pressed }) => [
                    styles.card,
                    selected && styles.selected,
                    cleared && styles.cleared,
                    isWrongAccusation && styles.wrong,
                    killerRevealed && styles.killer,
                    pressed && styles.pressed
                ]}
            >
                <View style={[styles.key, selected && styles.keySelected, killerRevealed && styles.keyKiller]}>
                    <Text style={[styles.keyText, killerRevealed && styles.keyTextKiller]}>{index + 1}</Text>
                </View>
                <View style={[styles.avatarFrame, killerRevealed && styles.avatarFrameKiller]}>
                    <Image
                        source={avatars[suspect.avatar]}
                        accessibilityLabel={suspect.name}
                        style={[styles.avatar, isWrongAccusation && styles.avatarWrong]}
                        resizeMode="contain"
                    />
                    {killerRevealed && <View pointerEvents="none" style={styles.avatarTint} />}
                </View>
                <Text style={[styles.name, killerRevealed && styles.nameKiller]}>{suspect.name}</Text>
                <Text style={[styles.role, killerRevealed && styles.roleKiller]}>{suspect.role.toUpperCase()}</Text>
                <Text style={[styles.statement, killerRevealed && styles.statementKiller]}>„{suspect.statement}”</Text>
                {cleared && <Text style={styles.safeLabel}>INOCENT CONFIRMAT</Text>}
                {isWrongAccusation && <Text style={styles.wrongLabel}>ACUZAT PE NEDREPT</Text>}
                {killerRevealed && (
                    <Animated.View
                        pointerEvents="none"
                        style={[styles.stamp, {
                            opacity: stamp,
                            transform: [
                                { rotate: '-10deg' },
                                { scale: stamp.interpolate({ inputRange: [0, 1], outputRange: [2.4, 1] }) }
                            ]
                        }]}
                    >
                        <Text style={styles.stampText}>DEMON DEMASCAT</Text>
                    </Animated.View>
                )}
            </Pressable>
            </Animated.View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    card: {
        minHeight: 220,
        padding: 10,
        backgroundColor: '#ebdfc4',
        borderWidth: 2,
        borderColor: '#b28b50',
        borderRadius: 10,
        alignItems: 'center',
        gap: 4,
        shadowColor: '#000',
        shadowOpacity: 0.35,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 8 },
        elevation: 6
    },
    pressed: { borderColor: '#f0c36e' },
    selected: { borderColor: '#a52e2e', backgroundColor: '#f3dcc2' },
    cleared: { borderColor: '#4c8a6c', backgroundColor: '#d6e5cf' },
    wrong: { borderColor: '#8a2828', backgroundColor: '#d8d0c2' },
    killer: { backgroundColor: '#3b0d0d', borderColor: ACCENT, shadowColor: ACCENT, shadowOpacity: 0.6, shadowRadius: 18 },
    ring: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 14, borderWidth: 8 },
    selectedGlow: {
        position: 'absolute',
        top: -4,
        left: -4,
        right: -4,
        bottom: -4,
        borderRadius: 13,
        borderWidth: 3,
        borderColor: 'rgba(255, 90, 60, 0.7)'
    },
    key: {
        position: 'absolute',
        top: 6,
        left: 6,
        zIndex: 2,
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: 'rgba(41, 37, 29, 0.78)',
        alignItems: 'center',
        justifyContent: 'center'
    },
    keySelected: { backgroundColor: '#a52e2e' },
    keyKiller: { backgroundColor: ACCENT },
    keyText: { color: '#f4ecd9', fontSize: 12, fontWeight: '700' },
    keyTextKiller: { color: '#1c0505' },
    avatarFrame: {
        width: '100%',
        maxWidth: 160,
        aspectRatio: 1,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#b28b50',
        overflow: 'hidden',
        marginBottom: 4
    },
    avatarFrameKiller: { borderColor: ACCENT },
    avatar: { width: '100%', height: '100%' },
    avatarWrong: { opacity: 0.55 },
    avatarTint: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(160, 20, 10, 0.38)' },
    name: { fontFamily: SERIF, color: '#762b27', fontSize: 19, fontWeight: '700' },
    nameKiller: { color: '#ff7466' },
    role: { color: '#695b43', fontSize: 12, letterSpacing: 0.8, textAlign: 'center' },
    roleKiller: { color: '#e0a59a' },
    statement: { color: '#29251d', fontSize: 14, lineHeight: 20, textAlign: 'center' },
    statementKiller: { color: '#f6d6d0' },
    safeLabel: { color: '#286b48', fontSize: 12, fontWeight: '700' },
    wrongLabel: { color: '#8a2828', fontSize: 12, fontWeight: '700' },
    stamp: {
        position: 'absolute',
        top: '34%',
        alignSelf: 'center',
        paddingVertical: 4,
        paddingHorizontal: 10,
        backgroundColor: 'rgba(28, 5, 5, 0.8)',
        borderWidth: 3,
        borderColor: ACCENT,
        borderRadius: 6
    },
    stampText: {
        color: ACCENT,
        fontFamily: SERIF,
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: 1.2,
        textShadowColor: 'rgba(255, 51, 51, 0.8)',
        textShadowRadius: 8
    }
});
