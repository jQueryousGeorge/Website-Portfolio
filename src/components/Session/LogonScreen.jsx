import React from 'react';
import './Session.scss';
import keyIcon from '../../assets/icons/win95/logon_key.png';
import { NO_AUTOFILL } from '../../config/legal';

const MAX_FIELD_LENGTH = 30;

// The "Welcome to Windows" box shown before the Desktop.
//
// It is for show only. There are no accounts and nothing is checked: OK, Cancel,
// the X button and the Enter key all let the visitor in. The two boxes are not
// connected to any code, so whatever is typed in them is never read, stored or
// sent anywhere. The password box is an ordinary text box with its characters
// hidden by CSS, so browsers and password managers do not treat it as a real
// password or offer to save it.
const LogonScreen = ({ onSignIn }) => {
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === 'Escape') {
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
                        <button type="button" className="logon-title-button" aria-label="Close" onClick={onSignIn}>&times;</button>
                    </span>
                </div>

                <div className="logon-body">
                    <img className="logon-icon" src={keyIcon} alt="" />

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
                            Just click OK. Any name works, no password is needed, and nothing you type is saved.
                        </p>
                    </div>

                    <div className="logon-buttons">
                        <button type="button" className="session-button session-button--default" onClick={onSignIn} autoFocus>OK</button>
                        <button type="button" className="session-button" onClick={onSignIn}>Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LogonScreen;
