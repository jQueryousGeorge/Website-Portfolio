import React, { useState } from 'react';
import '../shared/Win95Controls.scss';
import './Welcome.scss';
import bulbIcon from '../../../assets/icons/win95/bulb.png';
import { ACKNOWLEDGEMENT_SHORT } from '../../../config/legal';

// Tips shown one at a time under "Did you know...".
const TIPS = [
    "To open a program, you just click the Start button, and then click the program's icon.",
    'About Me, Projects and Contact Me on the Desktop are the quickest way to see who Tyler is and what he has built.',
    'My Computer holds every program on this site in one folder.',
    'You can type commands such as notepad, calc or winver into Start > Run...',
    'Start > Help explains how to get around.'
];

// The Windows 95 "Welcome" window. Only Close does anything: What's New and
// Online Registration are drawn to match the original and have no action.
const Welcome = ({ onCloseWindow }) => {
    // A different tip each time the window is opened. This only chooses which
    // line of text to show, so Math.random is fine here.
    const [tip] = useState(() => TIPS[Math.floor(Math.random() * TIPS.length)]);

    return (
        <div className="welcome">
            <h2 className="welcome-heading">
                Welcome to <span className="welcome-brand">Windows</span><span className="welcome-95">95</span>
            </h2>

            <div className="welcome-body">
                <div className="welcome-tip win95-inset">
                    <div className="welcome-tip-text">
                        <img src={bulbIcon} alt="" />
                        <div>
                            <strong>Did you know...</strong>
                            <p>{tip}</p>
                        </div>
                    </div>

                    {/* A drawn monitor with an arrow pointing at the Start button */}
                    <div className="welcome-monitor" aria-hidden="true">
                        <div className="welcome-screen">
                            <div className="welcome-arrow" />
                            <div className="welcome-taskbar"><span /></div>
                        </div>
                        <div className="welcome-stand" />
                    </div>
                </div>

                <div className="welcome-buttons">
                    <button type="button" className="win95-button" aria-disabled="true">What's New</button>
                    <button type="button" className="win95-button" aria-disabled="true">Online Registration</button>
                    <hr />
                    <button type="button" className="win95-button" onClick={() => onCloseWindow && onCloseWindow()}>Close</button>
                </div>
            </div>

            <p className="welcome-note">{ACKNOWLEDGEMENT_SHORT}</p>
        </div>
    );
};

export default Welcome;
