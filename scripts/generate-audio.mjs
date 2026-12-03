// Generează fișierele WAV din assets/audio pe baza acelorași parametri ca versiunea web
// (care folosea Web Audio API, indisponibil în React Native).
// Rulare: npm run generate-audio
import { Buffer } from 'node:buffer';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SAMPLE_RATE = 22050;
const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'audio');

// ---------- forme de undă ----------
const waves = {
    sine: phase => Math.sin(2 * Math.PI * phase),
    triangle: phase => 1 - 4 * Math.abs(((phase + 0.25) % 1) - 0.5),
    sawtooth: phase => 2 * (phase % 1) - 1,
    square: phase => (phase % 1 < 0.5 ? 1 : -1)
};

// Rampă exponențială ca exponentialRampToValueAtTime din Web Audio.
const expRamp = (from, to, progress) => from * (to / from) ** progress;

function envelopeAt(t, points) {
    // points: [[timp, valoare], ...] cu rampe exponențiale între ele
    if (t <= points[0][0]) return points[0][1];
    for (let i = 1; i < points.length; i += 1) {
        const [t0, v0] = points[i - 1];
        const [t1, v1] = points[i];
        if (t <= t1) return expRamp(v0, v1, (t - t0) / (t1 - t0));
    }
    return 0;
}

// ---------- efecte sonore (copie a sfx.js) ----------
function renderTones(tones) {
    const length = Math.max(...tones.map(t => (t.delay ?? 0) + (t.duration ?? 0.15) + 0.05));
    const buffer = new Float32Array(Math.ceil(length * SAMPLE_RATE));
    for (const { freq, type = 'sine', duration = 0.15, gain = 0.1, delay = 0, slideTo = null } of tones) {
        const wave = waves[type];
        let phase = 0;
        const start = Math.floor(delay * SAMPLE_RATE);
        const total = Math.floor((duration + 0.03) * SAMPLE_RATE);
        for (let i = 0; i < total && start + i < buffer.length; i += 1) {
            const t = i / SAMPLE_RATE;
            const f = slideTo ? expRamp(freq, slideTo, Math.min(1, t / duration)) : freq;
            phase += f / SAMPLE_RATE;
            const env = envelopeAt(t, [[0, 0.0001], [0.012, gain], [duration, 0.0001]]);
            buffer[start + i] += wave(phase) * env;
        }
    }
    return buffer;
}

const sfx = {
    select: [{ freq: 540, type: 'triangle', duration: 0.07, gain: 0.05 }],
    ability: [660, 880, 1320].map((freq, index) => ({ freq, duration: 0.4, gain: 0.06, delay: index * 0.07 })),
    success: [523.25, 659.25, 783.99, 1046.5].map((freq, index) =>
        ({ freq, type: 'triangle', duration: 0.42, gain: 0.08, delay: index * 0.09 })),
    fail: [
        { freq: 220, type: 'sawtooth', duration: 0.55, gain: 0.07, slideTo: 70 },
        { freq: 110, type: 'square', duration: 0.5, gain: 0.04, slideTo: 50, delay: 0.05 }
    ],
    victory: [392, 523.25, 659.25, 783.99, 659.25, 1046.5].map((freq, index) =>
        ({ freq, type: 'triangle', duration: index === 5 ? 0.9 : 0.25, gain: 0.08, delay: index * 0.14 }))
};

// ---------- coloane sonore (copie a music.js) ----------
const tracks = {
    medieval: {
        melody: [293.66, null, 349.23, 392, 440, null, 392, 349.23, 329.63, null, 293.66, 261.63, 293.66, null, 220, null],
        beatLength: 0.82,
        drone: [146.83, 220],
        filterFrequency: 1100
    },
    forest: {
        melody: [392, 440, 523.25, null, 493.88, 440, 392, null, 329.63, 392, 440, null, 349.23, 392, 293.66, null],
        beatLength: 0.68,
        drone: [130.81, 196],
        filterFrequency: 1500
    },
    mystery: {
        melody: [220, null, 261.63, 293.66, null, 311.13, 293.66, null, 220, 196, null, 233.08, 261.63, null, 196, null],
        beatLength: 1.02,
        drone: [110, 164.81],
        filterFrequency: 850
    }
};

function renderTrack({ melody, beatLength, drone, filterFrequency }) {
    const loopSeconds = melody.length * beatLength;
    const length = Math.round(loopSeconds * SAMPLE_RATE);
    const buffer = new Float32Array(length);

    // Drona: frecvențele sunt rotunjite ca să încapă un număr întreg de perioade
    // în buclă, astfel încât reluarea fișierului să nu facă „clic”.
    const alpha = 1 - Math.exp(-2 * Math.PI * filterFrequency / SAMPLE_RATE);
    drone.forEach((frequency, index) => {
        const cycles = Math.round(frequency * loopSeconds);
        const wave = waves[index === 0 ? 'sine' : 'triangle'];
        let filtered = 0;
        // Două treceri ca filtrul trece-jos să fie deja stabil la începutul buclei.
        for (let pass = 0; pass < 2; pass += 1) {
            for (let i = 0; i < length; i += 1) {
                filtered += alpha * (wave((cycles * i) / length) - filtered);
                if (pass === 1) buffer[i] += filtered * 0.12;
            }
        }
    });

    // Melodia: fiecare notă are două componente, ca în scheduleNote().
    melody.forEach((frequency, beat) => {
        if (frequency === null) return;
        const start = Math.floor((beat * beatLength + 0.08) * SAMPLE_RATE);
        const total = Math.floor(0.75 * SAMPLE_RATE);
        for (let i = 0; i < total; i += 1) {
            const t = i / SAMPLE_RATE;
            const env = envelopeAt(t, [[0, 0.0001], [0.035, 0.16], [0.72, 0.0001]]);
            const sample = 0.7 * waves.triangle(frequency * t) + 0.3 * waves.sine(frequency * 2 ** (3 / 1200) * t);
            buffer[(start + i) % length] += sample * env;
        }
    });
    return buffer;
}

// ---------- scriere WAV (PCM 16 biți, mono) ----------
function writeWav(name, samples, gain) {
    const data = Buffer.alloc(samples.length * 2);
    samples.forEach((value, i) => {
        data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, value * gain)) * 32767), i * 2);
    });
    const header = Buffer.alloc(44);
    header.write('RIFF', 0);
    header.writeUInt32LE(36 + data.length, 4);
    header.write('WAVE', 8);
    header.write('fmt ', 12);
    header.writeUInt32LE(16, 16);
    header.writeUInt16LE(1, 20);
    header.writeUInt16LE(1, 22);
    header.writeUInt32LE(SAMPLE_RATE, 24);
    header.writeUInt32LE(SAMPLE_RATE * 2, 28);
    header.writeUInt16LE(2, 32);
    header.writeUInt16LE(16, 34);
    header.write('data', 36);
    header.writeUInt32LE(data.length, 40);
    writeFileSync(join(OUT_DIR, `${name}.wav`), Buffer.concat([header, data]));
    console.log(`assets/audio/${name}.wav  (${(samples.length / SAMPLE_RATE).toFixed(2)} s)`);
}

mkdirSync(OUT_DIR, { recursive: true });
// Volumul este controlat apoi din aplicație (player.volume); aici doar amplificăm
// ca fișierele să nu fie prea încete pe telefon.
Object.entries(sfx).forEach(([name, tones]) => writeWav(`sfx-${name}`, renderTones(tones), 8));
Object.entries(tracks).forEach(([name, track]) => writeWav(`music-${name}`, renderTrack(track), 2.4));
