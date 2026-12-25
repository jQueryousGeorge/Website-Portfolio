// True on phones and tablets, where the main pointer is a finger rather than a mouse.
export function isTouchDevice() {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return false;
    }
    return window.matchMedia('(pointer: coarse)').matches;
}
