import React, { useState, useRef, useEffect } from 'react';
import './Run.scss';
import errorIcon from '../../../assets/icons/shut_down.png';
import runDialogIcon from '../../../assets/icons/win95/run_dialog.png';
import { NO_AUTOFILL } from '../../../config/legal';
import { RUN_COMMANDS_FILE_NAME, appWindow } from '../../../config/apps';
import { PROFILE_LINKS } from '../../../config/profile';
import { MAX_COMMAND_LENGTH, resolveRunCommand } from '../../../config/runCommands';

// The Run box. It can only open what is listed in config/runCommands.js: the
// typed text is looked up in that list and is never executed.
const Run = ({ onCloseWindow, onOpenWindow }) => {
    const [command, setCommand] = useState('');
    const [badCommand, setBadCommand] = useState(null); // text of a command that was not found
    const inputRef = useRef(null);

    useEffect(() => {
        // focus the input when opened
        if (inputRef.current) inputRef.current.focus();
    }, []);

    const close = () => { if (onCloseWindow) onCloseWindow(); };

    const handleOK = () => {
        const value = (command || '').trim();
        const match = resolveRunCommand(value);

        if (!match) {
            setBadCommand(value);
            return;
        }

        if (match.type === 'action' && match.action === 'resume') {
            window.open(PROFILE_LINKS.resume, '_blank', 'noopener,noreferrer');
        } else if (match.type === 'app' && onOpenWindow) {
            onOpenWindow(appWindow(match.appId));
        }
        close();
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleOK();
        }
    };

    const showCommandsFile = () => {
        setBadCommand(null);
        if (onOpenWindow) onOpenWindow(appWindow('runCommandsFile'));
    };

    return (
        <div className="run-container">
            <div className="run-intro">
                <img className="run-icon" src={runDialogIcon} alt="" />
                <div className="run-title">Type the name of a program, folder, or document, and Windows will open it for you.</div>
            </div>
            <div className="run-row">
                <label className="run-label" htmlFor="run-input">Open:</label>
                <input
                    id="run-input"
                    ref={inputRef}
                    className="run-input"
                    value={command}
                    maxLength={MAX_COMMAND_LENGTH}
                    {...NO_AUTOFILL}
                    onChange={(e) => setCommand(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <div className="run-dropdown-toggle" aria-hidden>▾</div>
            </div>
            <div className="run-actions">
                <button className="win95-button" onClick={handleOK}>OK</button>
                <button className="win95-button" onClick={close}>Cancel</button>
                <button className="win95-button" disabled>Browse...</button>
            </div>

            {badCommand !== null && (
                <div className="modal-overlay" onClick={() => setBadCommand(null)}>
                    <div className="modal warning" role="alertdialog" aria-label="Run error" onClick={(e) => e.stopPropagation()}>
                        <img className="warning-icon" src={errorIcon} alt="" />
                        <div className="warning-text">
                            Windows cannot find '{badCommand}'. Every command is listed in {RUN_COMMANDS_FILE_NAME} (Windows Explorer &gt; Computer Files).
                        </div>
                        <div className="modal-actions">
                            <button className="win95-button" onClick={() => setBadCommand(null)}>OK</button>
                            <button className="win95-button" onClick={showCommandsFile}>Show commands</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Run;
