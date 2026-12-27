import React, { useId } from 'react';
import './ErrorMessage.scss';

// The body of an "Error" window: an icon, a message and one button that closes it.
// To add another error, add an entry to config/apps.js (copy `taskFailedError`) and
// give it a message in config/appComponents.js.
const ErrorMessage = ({ icon, buttonText = 'OK', onCloseWindow, children }) => {
    // Unique per window, as two errors can be open at once
    const textId = useId();

    return (
        <div className="error-message" role="alertdialog" aria-label="Error" aria-describedby={textId}>
            <div className="error-message-body">
                {icon && <img src={icon} alt="" />}
                <p id={textId}>{children}</p>
            </div>
            <button type="button" className="error-message-button" onClick={onCloseWindow} autoFocus>{buttonText}</button>
        </div>
    );
};

export default ErrorMessage;
