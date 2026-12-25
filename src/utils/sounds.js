// The two sound effects on the site. Sounds are bundled files chosen by name
// from this fixed list; nothing a visitor types can pick a file or a URL.
//
// Browsers only allow sound after the visitor has clicked or pressed a key, so
// playSound is only ever called from a click or key handler. If the browser
// still refuses, the failure is ignored and the site carries on silently.

import startupSound from '../assets/sounds/startup.mp4';
import shutdownSound from '../assets/sounds/shutdown.mp4';

export const SOUNDS = {
    startup: { label: 'Start Windows', src: startupSound },
    shutdown: { label: 'Exit Windows', src: shutdownSound }
};

const VOLUME = 0.6;

let current = null;

export function stopSound() {
    if (!current) return;
    try {
        current.pause();
    } catch (error) {
        // ignore: nothing was playing
    }
    current = null;
}

// Plays one of the sounds above. Returns true if playback was started.
export function playSound(name) {
    if (!Object.prototype.hasOwnProperty.call(SOUNDS, name)) return false;
    if (typeof Audio === 'undefined') return false;

    stopSound();
    try {
        const audio = new Audio(SOUNDS[name].src);
        audio.volume = VOLUME;
        const result = audio.play();
        if (result && typeof result.catch === 'function') {
            result.catch(() => {});
        }
        current = audio;
        return true;
    } catch (error) {
        return false;
    }
}
