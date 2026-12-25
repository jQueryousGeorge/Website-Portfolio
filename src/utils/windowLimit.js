// Centralized window limit logic for easier testing and reuse

export const MAX_WINDOWS = 20;

// Returns true if opening the requested window is allowed.
// Allows focusing an existing window even when at the limit.
export function canOpenWindow(openWindows, windowId, max = MAX_WINDOWS) {
    if (!openWindows) return true;
    if (openWindows[windowId]) return true;
    return Object.keys(openWindows).length < max;
}

// The id of the front-most window that is not minimized, leaving out one that is
// being closed or minimized. Null when nothing is left on screen.
export function topWindowId(openWindows, excludedId) {
    const visible = Object.values(openWindows || {})
        .filter((win) => win.id !== excludedId && !win.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);
    return visible.length > 0 ? visible[0].id : null;
}
