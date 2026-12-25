import React, { useEffect, useState } from 'react';
import './Session.scss';
import shutDownIcon from '../../assets/icons/win95/shut_down_dialog.png';

// The four choices, in the order Windows 95 lists them.
export const SHUT_DOWN_OPTIONS = [
    { id: 'shutdown', label: 'Shut down the computer?' },
    { id: 'restart', label: 'Restart the computer?' },
    { id: 'dos', label: 'Restart the computer in MS-DOS mode?' },
    { id: 'logoff', label: 'Close all programs and log on as a different user?' }
];

// The "Shut Down Windows" box, drawn over a dimmed Desktop.
// onChoose is called with one of the ids above; onCancel closes the box.
const ShutDownDialog = ({ onChoose, onCancel, onHelp }) => {
    const [choice, setChoice] = useState(SHUT_DOWN_OPTIONS[0].id);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onCancel();
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onCancel]);

    return (
        <div className="shutdown-overlay">
            <div className="shutdown-dialog" role="dialog" aria-modal="true" aria-labelledby="shutdown-title">
                <div className="logon-title-bar">
                    <span id="shutdown-title">Shut Down Windows</span>
                    <span className="logon-title-buttons">
                        <button type="button" className="logon-title-button" aria-label="Close" onClick={onCancel}>&times;</button>
                    </span>
                </div>

                <div className="shutdown-body">
                    <img className="logon-icon" src={shutDownIcon} alt="" />
                    <fieldset className="shutdown-options">
                        <legend>Are you sure you want to:</legend>
                        {SHUT_DOWN_OPTIONS.map((option) => (
                            <label key={option.id}>
                                <input
                                    type="radio"
                                    name="shutdown-option"
                                    value={option.id}
                                    checked={choice === option.id}
                                    onChange={() => setChoice(option.id)}
                                />
                                <span>{option.label}</span>
                            </label>
                        ))}
                    </fieldset>
                </div>

                <div className="shutdown-buttons">
                    <button type="button" className="session-button session-button--default" onClick={() => onChoose(choice)} autoFocus>Yes</button>
                    <button type="button" className="session-button" onClick={onCancel}>No</button>
                    <button type="button" className="session-button" onClick={onHelp}>Help</button>
                </div>
            </div>
        </div>
    );
};

export default ShutDownDialog;
