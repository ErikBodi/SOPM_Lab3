// Coloane sonore în buclă. Fișierele WAV sunt generate de scripts/generate-audio.mjs
// din aceleași melodii și drone ca versiunea web.
import { createPlayer } from './player';

const SOURCES = {
    medieval: require('../../assets/audio/music-medieval.wav'),
    forest: require('../../assets/audio/music-forest.wav'),
    mystery: require('../../assets/audio/music-mystery.wav')
};

const players = {};
let activeTrack = 'medieval';
let volume = 0.22;
let isPlaying = false;

function getPlayer(trackId) {
    if (!players[trackId]) {
        const player = createPlayer(SOURCES[trackId]);
        player.loop = true;
        players[trackId] = player;
    }
    players[trackId].volume = volume;
    return players[trackId];
}

async function play() {
    if (isPlaying) {
        return;
    }
    const player = getPlayer(activeTrack);
    await player.seekTo(0);
    player.play();
    isPlaying = true;
}

async function pause() {
    if (!isPlaying) {
        return;
    }
    players[activeTrack]?.pause();
    isPlaying = false;
}

async function toggle() {
    if (isPlaying) {
        await pause();
    } else {
        await play();
    }
}

function setVolume(value) {
    if (!Number.isFinite(value)) {
        throw new TypeError('Volume must be a finite number between 0 and 1.');
    }
    volume = Math.max(0, Math.min(1, value));
    Object.values(players).forEach(player => {
        player.volume = volume;
    });
}

function selectTrack(trackId) {
    if (!Object.prototype.hasOwnProperty.call(SOURCES, trackId)) {
        throw new RangeError(`Unknown music track: ${trackId}`);
    }
    if (trackId === activeTrack) {
        return;
    }
    const wasPlaying = isPlaying;
    if (wasPlaying) {
        players[activeTrack]?.pause();
        isPlaying = false;
    }
    activeTrack = trackId;
    if (wasPlaying) {
        play().catch(error => console.warn('Could not switch music track.', error));
    }
}

export const music = Object.freeze({
    play,
    pause,
    toggle,
    setVolume,
    selectTrack,
    get track() {
        return activeTrack;
    },
    get isPlaying() {
        return isPlaying;
    },
    get volume() {
        return volume;
    }
});
