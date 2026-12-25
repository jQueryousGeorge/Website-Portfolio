// The desktop wallpapers offered by Control Panel > Display.
// This is a fixed list of pictures bundled with the site: nothing can be
// uploaded or typed in, and a picture is only downloaded when it is picked.
// The choice is not saved anywhere, so it goes back to (None) on reload.

import cloudsImage from '../assets/wallpapers/clouds.png';
import windows95Image from '../assets/wallpapers/windows95.png';
import windows95LogoImage from '../assets/wallpapers/windows95_logo.jpg';
import blueScreenImage from '../assets/wallpapers/blue_screen.jpg';

export const DESKTOP_WALLPAPERS = [
    { id: 'none', name: '(None)', image: null },
    { id: 'clouds', name: 'Clouds', image: cloudsImage },
    { id: 'windows95', name: 'Windows 95', image: windows95Image },
    { id: 'windows95-logo', name: 'Windows 95 Logo', image: windows95LogoImage },
    { id: 'blue-screen', name: 'Blue Screen', image: blueScreenImage }
];

export const DEFAULT_DESKTOP_WALLPAPER_ID = 'none';

let currentWallpaperId = DEFAULT_DESKTOP_WALLPAPER_ID;

export function getDesktopWallpaperId() {
    return currentWallpaperId;
}

// Sets the desktop wallpaper. An id that is not in the list is ignored.
// Returns true when the wallpaper was applied.
export function applyDesktopWallpaper(wallpaperId) {
    const wallpaper = DESKTOP_WALLPAPERS.find((entry) => entry.id === wallpaperId);
    if (!wallpaper) return false;
    currentWallpaperId = wallpaper.id;
    if (typeof document !== 'undefined') {
        const rootStyle = document.documentElement.style;
        if (wallpaper.image) {
            rootStyle.setProperty('--desktop-wallpaper', `url("${wallpaper.image}")`);
        } else {
            rootStyle.removeProperty('--desktop-wallpaper');
        }
    }
    return true;
}
