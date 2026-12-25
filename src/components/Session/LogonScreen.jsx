import React, { useState } from 'react';
import './Session.scss';
import keysIcon from '../../assets/icons/logon_keys.ico';
import MessageBox from '../apps/shared/MessageBox';
import { NO_AUTOFILL } from '../../config/legal';

const MAX_FIELD_LENGTH = 30;

// The "Welcome to Windows" box shown before the Desktop.
//
// It is for show only. There are no accounts and nothing is checked: the Log In
// button and the Enter key let the visitor in. The X button does not; it shows
// a message pointing at the Log In button instead. The two boxes are not
// connected to any code, so whatever is typed in them is never read, stored or
// sent anywhere. The password box is an ordinary text box with its characters
// hidden by CSS, so browsers and password managers do not treat it as a real
// password or offer to save it.
const LogonScreen = ({ onSignIn }) => {
    const [showNotice, setShowNotice] = useState(false);

    const handleKeyDown = (e) => {
        // While the message is up, Enter and Esc only dismiss it
        if (showNotice) {
            if (e.key === 'Enter' || e.key === 'Escape') {
                e.preventDefault();
                setShowNotice(false);
            }
            return;
        }
        if (e.key === 'Enter') {
            e.preventDefault();
            onSignIn();
        }
    };

    return (
        <div className="session-screen session-screen--logon" onKeyDown={handleKeyDown}>
            <div className="logon-dialog" role="dialog" aria-labelledby="logon-title" aria-describedby="logon-note">
                <div className="logon-title-bar">
                    <span id="logon-title">Welcome to Windows</span>
                    <span className="logon-title-buttons">
                        <span className="logon-title-button" aria-hidden="true">?</span>
                        <button type="button" className="logon-title-button" aria-label="Close" onClick={() => setShowNotice(true)}>&times;</button>
                    </span>
                </div>

                <div className="logon-body">
                    <img className="logon-icon" src={keysIcon} alt="" />

                    <div className="logon-fields">
                        <p className="logon-prompt">Type a user name and password to log on to Windows.</p>

                        <label htmlFor="logon-user"><u>U</u>ser name:</label>
                        <input
                            id="logon-user"
                            type="text"
                            defaultValue="Guest"
                            maxLength={MAX_FIELD_LENGTH}
                            {...NO_AUTOFILL}
                        />

                        <label htmlFor="logon-secret"><u>P</u>assword:</label>
                        <input
                            id="logon-secret"
                            className="logon-masked"
                            type="text"
                            maxLength={MAX_FIELD_LENGTH}
                            {...NO_AUTOFILL}
                        />

                        <p className="logon-note" id="logon-note">
                            Just click Log In. Any name works, no password is needed, and nothing you type is saved.
                        </p>
                    </div>

                    <div className="logon-buttons">
                        <button type="button" className="session-button session-button--default" onClick={onSignIn} autoFocus>Log In</button>
                    </div>
                </div>

                {showNotice && (
                    <MessageBox title="Welcome to Windows" icon={keysIcon} onClose={() => setShowNotice(false)}>
                        You must log in to use this computer. Click the Log In button to continue.
                        No user name or password is needed.
                    </MessageBox>
                )}
            </div>
        </div>
    );
};

export default LogonScreen;
