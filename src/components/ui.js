// Componente mici refolosite: butoane și apariția animată (echivalentul .scroll-reveal).
import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { prefersReducedMotion } from '../game/effects';
import { ACCENT } from '../theme/themes';

export function Reveal({ delay = 0, style, children }) {
    const progress = useState(() => new Animated.Value(prefersReducedMotion() ? 1 : 0))[0];
    useEffect(() => {
        Animated.timing(progress, { toValue: 1, duration: 450, delay, useNativeDriver: true }).start();
    }, [progress, delay]);
    return (
        <Animated.View
            style={[style, {
                opacity: progress,
                transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }]
            }]}
        >
            {children}
        </Animated.View>
    );
}

// .btn din versiunea web: fundal negru, contur roșu, se aprinde la apăsare.
export function Button({ title, onPress, disabled, style, textStyle, accessibilityLabel }) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel ?? title}
            accessibilityState={{ disabled: !!disabled }}
            disabled={disabled}
            onPress={onPress}
            style={({ pressed }) => [styles.btn, pressed && styles.btnPressed, disabled && styles.btnDisabled, style]}
        >
            {({ pressed }) => <Text style={[styles.btnText, pressed && styles.btnTextPressed, textStyle]}>{title}</Text>}
        </Pressable>
    );
}

// .background-choice: buton mic cu stare apăsat / nepăsat.
export function Choice({ title, selected, onPress, style, accessibilityLabel }) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel ?? title}
            accessibilityState={{ selected: !!selected }}
            onPress={onPress}
            style={({ pressed }) => [styles.choice, (selected || pressed) && styles.choiceActive, style]}
        >
            <Text style={[styles.choiceText, (selected) && styles.choiceTextActive]}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    btn: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        borderWidth: 2,
        borderColor: ACCENT,
        borderRadius: 8,
        alignItems: 'center'
    },
    btnPressed: {
        backgroundColor: ACCENT,
        transform: [{ scale: 1.05 }],
        shadowColor: ACCENT,
        shadowOpacity: 0.9,
        shadowRadius: 12,
        elevation: 8
    },
    btnDisabled: { opacity: 0.55 },
    btnText: { color: '#fff', fontSize: 18, textAlign: 'center' },
    btnTextPressed: { color: '#000' },
    choice: {
        paddingVertical: 8,
        paddingHorizontal: 10,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        borderWidth: 2,
        borderColor: ACCENT,
        borderRadius: 8,
        alignItems: 'center'
    },
    choiceActive: { backgroundColor: ACCENT },
    choiceText: { color: '#fff', fontSize: 14 },
    choiceTextActive: { color: '#000', fontWeight: '700' }
});
