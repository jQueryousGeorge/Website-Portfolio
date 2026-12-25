import React, { useEffect, useState } from 'react';
import '../shared/Win95Controls.scss';
import './ControlPanel.scss';
import soundFileIcon from '../../../assets/icons/sound_event_cd.ico';
import { SOUNDS, playSound, stopSound } from '../../../utils/sounds';

const SOUND_NAMES = Object.keys(SOUNDS);

// Control Panel > Sounds: lists the site's sounds and plays the selected one.
// The list is fixed (see utils/sounds.js); nothing can be added or uploaded.
const Sounds = ({ onCloseWindow }) => {
    const [selected, setSelected] = useState(SOUND_NAMES[0]);

    // Stop any sound still playing when this window closes
    useEffect(() => stopSound, []);

    return (
        <div className="win95-panel">
            <div className="win95-group">
                <span className="win95-group-title">Events</span>
                <div className="sounds-list win95-inset" role="listbox" aria-label="Events">
                    {SOUND_NAMES.map((name) => (
                        <button
                            key={name}
                            type="button"
                            role="option"
                            aria-selected={name === selected}
                            className={`display-option ${name === selected ? 'selected' : ''}`}
                            onClick={() => setSelected(name)}
                            onDoubleClick={() => playSound(name)}
                        >
                            <img className="sounds-speaker" src={soundFileIcon} alt="" />
                            {SOUNDS[name].label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="win95-group">
                <span className="win95-group-title">Sound</span>
                <div className="sounds-preview">
                    <span>Preview:</span>
                    <button type="button" className="win95-button" aria-label="Play" onClick={() => playSound(selected)}>&#9654;</button>
                    <button type="button" className="win95-button" aria-label="Stop" onClick={stopSound}>&#9632;</button>
                </div>
            </div>

            <div className="win95-actions">
                <button className="win95-button" onClick={() => onCloseWindow && onCloseWindow()}>OK</button>
            </div>
        </div>
    );
};

export default Sounds;
