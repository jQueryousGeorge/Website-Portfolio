import React, { useState } from 'react';
import '../shared/Win95Controls.scss';
import './ControlPanel.scss';
import { DESKTOP_COLORS, applyDesktopColor, getDesktopColorId } from '../../../config/desktopColors';
import { DEFAULT_DESKTOP_WALLPAPER_ID, DESKTOP_WALLPAPERS, applyDesktopWallpaper, getDesktopWallpaperId } from '../../../config/desktopWallpapers';

// Control Panel > Display: pick the desktop wallpaper and background colour,
// each from a fixed list. A wallpaper covers the colour, so picking a colour
// also sets the wallpaper back to (None); otherwise the colour would be applied
// but stay hidden behind the picture.
const DisplayProperties = ({ onCloseWindow }) => {
    const [colorId, setColorId] = useState(getDesktopColorId());
    const [wallpaperId, setWallpaperId] = useState(getDesktopWallpaperId());
    const color = DESKTOP_COLORS.find((entry) => entry.id === colorId) || DESKTOP_COLORS[0];
    const wallpaper = DESKTOP_WALLPAPERS.find((entry) => entry.id === wallpaperId) || DESKTOP_WALLPAPERS[0];

    const close = () => { if (onCloseWindow) onCloseWindow(); };
    const apply = () => {
        applyDesktopColor(color.id);
        applyDesktopWallpaper(wallpaper.id);
    };

    return (
        <div className="win95-panel">
            <div className="display-monitor" aria-hidden="true">
                <div
                    className="display-screen"
                    style={{
                        backgroundColor: color.value,
                        backgroundImage: wallpaper.image ? `url("${wallpaper.image}")` : 'none'
                    }}
                >
                    <div className="display-sample-window">
                        <div className="display-sample-title" />
                    </div>
                </div>
                <div className="display-stand" />
            </div>

            <div className="win95-group">
                <span className="win95-group-title">Wallpaper</span>
                <div className="win95-inset display-list" role="listbox" aria-label="Wallpaper">
                    {DESKTOP_WALLPAPERS.map((entry) => (
                        <button
                            key={entry.id}
                            type="button"
                            role="option"
                            aria-selected={entry.id === wallpaper.id}
                            className={`display-option ${entry.id === wallpaper.id ? 'selected' : ''}`}
                            onClick={() => setWallpaperId(entry.id)}
                        >
                            {entry.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="win95-group">
                <span className="win95-group-title">Desktop colour</span>
                <div className="win95-inset display-list" role="listbox" aria-label="Desktop colour">
                    {DESKTOP_COLORS.map((entry) => (
                        <button
                            key={entry.id}
                            type="button"
                            role="option"
                            aria-selected={entry.id === color.id}
                            className={`display-option ${entry.id === color.id ? 'selected' : ''}`}
                            onClick={() => { setColorId(entry.id); setWallpaperId(DEFAULT_DESKTOP_WALLPAPER_ID); }}
                        >
                            <span className="display-swatch" style={{ backgroundColor: entry.value }} />
                            {entry.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="win95-actions">
                <button className="win95-button" onClick={() => { apply(); close(); }}>OK</button>
                <button className="win95-button" onClick={close}>Cancel</button>
                <button className="win95-button" onClick={apply}>Apply</button>
            </div>
        </div>
    );
};

export default DisplayProperties;
