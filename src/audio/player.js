import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';

let modeConfigured = false;

// Pe iOS, sunetul se aude și când telefonul este pe silențios (ca în browser).
export function configureAudio() {
    if (modeConfigured) {
        return;
    }
    modeConfigured = true;
    setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' })
        .catch(error => console.warn('Could not configure the audio mode.', error));
}

export function createPlayer(source) {
    configureAudio();
    return createAudioPlayer(source);
}
