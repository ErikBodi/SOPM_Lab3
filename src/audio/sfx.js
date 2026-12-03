// Efecte sonore scurte. Fișierele WAV sunt generate de scripts/generate-audio.mjs
// cu aceiași parametri ca sintetizatorul Web Audio din versiunea web.
import { createPlayer } from './player';

const SOURCES = {
    select: require('../../assets/audio/sfx-select.wav'),
    ability: require('../../assets/audio/sfx-ability.wav'),
    success: require('../../assets/audio/sfx-success.wav'),
    fail: require('../../assets/audio/sfx-fail.wav'),
    victory: require('../../assets/audio/sfx-victory.wav')
};

export const sfx = (() => {
    const players = {};
    let enabled = true;

    function play(name) {
        if (!enabled) {
            return;
        }
        try {
            players[name] ??= createPlayer(SOURCES[name]);
            const player = players[name];
            player.seekTo(0).catch(() => {});
            player.play();
        } catch (error) {
            console.warn(`Could not play sound effect "${name}".`, error);
        }
    }

    return {
        get enabled() {
            return enabled;
        },
        setEnabled(value) {
            enabled = value;
        },
        select: () => play('select'),
        ability: () => play('ability'),
        success: () => play('success'),
        fail: () => play('fail'),
        victory: () => play('victory')
    };
})();
