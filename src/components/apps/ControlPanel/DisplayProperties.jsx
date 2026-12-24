import React, { useState } from 'react';
import '../shared/Win95Controls.scss';
import './ControlPanel.scss';
import { DESKTOP_COLORS, applyDesktopColor, getDesktopColorId } from '../../../config/desktopColors';

// Control Panel > Display: pick the desktop background from a fixed list.
const DisplayProperties = ({ onCloseWindow }) => {
    const [selectedId, setSelectedId] = useState(getDesktopColorId());
    const selected = DESKTOP_COLORS.find((color) => color.id === selectedId) || DESKTOP_COLORS[0];

    const close = () => { if (onCloseWindow) onCloseWindow(); };
    const apply = () => applyDesktopColor(selected.id);

    return (
        <div className="win95-panel">
            <div className="display-monitor" aria-hidden="true">
                <div className="display-screen" style={{ backgroundColor: selected.value }}>
                    <div className="display-sample-window">
                        <div className="display-sample-title" />
                    </div>
                </div>
                <div className="display-stand" />
            </div>

            <div className="win95-group">
                <span className="win95-group-title">Desktop colour</span>
                <div className="win95-inset display-list" role="listbox" aria-label="Desktop colour">
                    {DESKTOP_COLORS.map((color) => (
                        <button
                            key={color.id}
                            type="button"
                            role="option"
                            aria-selected={color.id === selected.id}
                            className={`display-option ${color.id === selected.id ? 'selected' : ''}`}
                            onClick={() => setSelectedId(color.id)}
                        >
                            <span className="display-swatch" style={{ backgroundColor: color.value }} />
                            {color.name}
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
