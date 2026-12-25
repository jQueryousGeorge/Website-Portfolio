// The desktop background colours offered by Control Panel > Display.
// (The wallpapers are in desktopWallpapers.js.)
// This is a fixed list: the desktop can only ever be set to one of these, and
// the choice is not saved anywhere, so it goes back to teal on reload.

export const DESKTOP_COLORS = [
    { id: 'teal', name: 'Windows 95 Teal (default)', value: '#008080' },
    { id: 'navy', name: 'Navy', value: '#000080' },
    { id: 'eggplant', name: 'Eggplant', value: '#400040' },
    { id: 'rainy-day', name: 'Rainy Day', value: '#4f657d' },
    { id: 'spruce', name: 'Spruce', value: '#2f5f4f' },
    { id: 'brick', name: 'Brick', value: '#7a2a1a' },
    { id: 'slate', name: 'Slate', value: '#50606f' },
    { id: 'storm', name: 'Storm', value: '#101010' }
];

export const DEFAULT_DESKTOP_COLOR_ID = 'teal';

let currentColorId = DEFAULT_DESKTOP_COLOR_ID;

export function getDesktopColorId() {
    return currentColorId;
}

// Sets the desktop background. An id that is not in the list is ignored.
// Returns true when the colour was applied.
export function applyDesktopColor(colorId) {
    const color = DESKTOP_COLORS.find((entry) => entry.id === colorId);
    if (!color) return false;
    currentColorId = color.id;
    if (typeof document !== 'undefined') {
        document.documentElement.style.setProperty('--desktop-bg', color.value);
    }
    return true;
}
