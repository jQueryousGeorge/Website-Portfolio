import React from 'react';
import '../shared/Win95Controls.scss';
import './ControlPanel.scss';
import computerIcon from '../../../assets/icons/my_computer.ico';
import { PROFILE } from '../../../config/profile';
import { ACKNOWLEDGEMENT_LINES } from '../../../config/legal';

// Control Panel > System: a read-only "System Properties" page about the site.
const SystemProperties = ({ onCloseWindow }) => (
    <div className="win95-panel">
        <div className="system-layout">
            <img className="system-icon" src={computerIcon} alt="" />
            <dl className="system-facts">
                <dt>System:</dt>
                <dd>Windows 95 tribute</dd>
                <dd>Portfolio Edition</dd>

                <dt>Registered to:</dt>
                <dd>{PROFILE.name}</dd>
                <dd>Tyler's Website Portfolio - Windows 95</dd>

                <dt>Computer:</dt>
                <dd>Built with React and Sass</dd>
                <dd>Runs entirely in your web browser</dd>
            </dl>
        </div>

        <p className="system-note">{ACKNOWLEDGEMENT_LINES.join(' ')}</p>

        <div className="win95-actions">
            <button className="win95-button" onClick={() => onCloseWindow && onCloseWindow()}>OK</button>
        </div>
    </div>
);

export default SystemProperties;
