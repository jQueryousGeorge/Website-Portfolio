import React, { useEffect } from 'react';
import './Session.scss';

// The full-screen messages between the Desktop and the log on box. They are
// plain text on a plain background: no images.
//
// mode: 'starting'     - a blank Desktop while Windows "loads" after log on
//       'shuttingDown' - "Please wait while your computer shuts down."
//       'off'          - "It's now safe to turn off your computer."
//                        A click or any key turns the computer back on.
//       'restarting'   - a black screen before the log on box returns
const PowerScreen = ({ mode, onPowerOn }) => {
    const isOff = mode === 'off';

    useEffect(() => {
        if (!isOff) return undefined;
        const handleKeyDown = () => onPowerOn();
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOff, onPowerOn]);

    if (mode === 'starting') {
        return <div className="session-screen session-screen--starting" role="status" aria-label="Starting Windows" />;
    }

    if (mode === 'shuttingDown') {
        return (
            <div className="session-screen session-screen--power" role="status">
                <p className="power-message">Please wait while your computer<br />shuts down.</p>
            </div>
        );
    }

    if (isOff) {
        return (
            <div className="session-screen session-screen--power session-screen--off" onClick={onPowerOn}>
                <p className="power-message">It's now safe to turn off<br />your computer.</p>
                <button type="button" className="power-hint" autoFocus>
                    Click anywhere or press any key to turn it back on
                </button>
            </div>
        );
    }

    return (
        <div className="session-screen session-screen--power session-screen--boot" role="status">
            <p className="boot-text">Starting Windows 95...</p>
        </div>
    );
};

export default PowerScreen;
