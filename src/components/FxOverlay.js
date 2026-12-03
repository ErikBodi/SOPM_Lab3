import { useCallback, useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { prefersReducedMotion, subscribeFx } from '../game/effects';

let nextId = 0;

function Flash({ id, kind, onRemove }) {
    const opacity = useState(() => new Animated.Value(1))[0];
    useEffect(() => {
        Animated.timing(opacity, { toValue: 0, duration: 700, easing: Easing.out(Easing.quad), useNativeDriver: true })
            .start(() => onRemove(id));
    }, [opacity, id, onRemove]);
    return (
        <Animated.View
            pointerEvents="none"
            style={[StyleSheet.absoluteFill, { opacity, backgroundColor: kind === 'success' ? 'rgba(255, 196, 107, 0.22)' : 'rgba(200, 20, 20, 0.32)' }]}
        />
    );
}

// Direcția, mărimea și durata fiecărei scântei, alese la întâmplare ca pe web.
function randomEmber() {
    const angle = Math.random() * Math.PI * 2;
    const distance = 70 + Math.random() * 170;
    return {
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance - 60,
        size: 4 + Math.random() * 6,
        duration: 800 + Math.random() * 700
    };
}

function Ember({ id, x, y, color, params, onRemove }) {
    const progress = useState(() => new Animated.Value(0))[0];

    useEffect(() => {
        Animated.timing(progress, { toValue: 1, duration: params.duration, easing: Easing.out(Easing.cubic), useNativeDriver: true })
            .start(() => onRemove(id));
    }, [progress, params, id, onRemove]);

    return (
        <Animated.View
            pointerEvents="none"
            style={{
                position: 'absolute',
                left: x - params.size / 2,
                top: y - params.size / 2,
                width: params.size,
                height: params.size,
                borderRadius: params.size / 2,
                backgroundColor: color,
                shadowColor: color,
                shadowOpacity: 0.9,
                shadowRadius: 6,
                opacity: progress.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 0.8, 0] }),
                transform: [
                    { translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [0, params.dx] }) },
                    { translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [0, params.dy] }) },
                    { scale: progress.interpolate({ inputRange: [0, 1], outputRange: [1, 0.3] }) }
                ]
            }}
        />
    );
}

// Strat transparent peste tot ecranul pentru străfulgerări și scântei.
export default function FxOverlay() {
    const [items, setItems] = useState([]);

    useEffect(() => subscribeFx(event => {
        if (event.type === 'flash') {
            if (prefersReducedMotion()) {
                return;
            }
            setItems(current => [...current, { id: nextId++, type: 'flash', kind: event.kind }]);
        } else if (event.type === 'embers') {
            const embers = Array.from({ length: event.count }, (_, index) => ({
                id: nextId++,
                type: 'ember',
                x: event.x,
                y: event.y,
                color: event.palette[index % event.palette.length],
                params: randomEmber()
            }));
            setItems(current => [...current, ...embers]);
        }
    }), []);

    const remove = useCallback(id => setItems(current => current.filter(item => item.id !== id)), []);

    return (
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
            {items.map(item => (item.type === 'flash'
                ? <Flash key={item.id} id={item.id} kind={item.kind} onRemove={remove} />
                : <Ember key={item.id} id={item.id} x={item.x} y={item.y} color={item.color} params={item.params} onRemove={remove} />))}
        </View>
    );
}
