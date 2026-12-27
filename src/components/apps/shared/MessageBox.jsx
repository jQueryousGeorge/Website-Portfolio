import React from 'react';
import './Win95Controls.scss';

// A small Windows 95 message box shown over the window that opened it.
// `titleIcon` is an optional 16px icon for the title bar.
const MessageBox = ({ title, titleIcon, icon, children, onClose }) => (
    <div className="message-box-overlay" onClick={onClose}>
        <div className="message-box" role="alertdialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
            <div className="message-box-title">
                {titleIcon && <img src={titleIcon} alt="" />}
                {title}
            </div>
            <div className="message-box-body">
                {icon && <img src={icon} alt="" />}
                <div>{children}</div>
            </div>
            <div className="message-box-actions">
                <button className="win95-button" onClick={onClose} autoFocus>OK</button>
            </div>
        </div>
    </div>
);

export default MessageBox;
