import React, { useState } from 'react';
import '../shared/Win95Controls.scss';
import './Help.scss';
import helpPageIcon from '../../../assets/icons/help_page.png';
import { RUN_COMMANDS_FILE_NAME, appWindow } from '../../../config/apps';
import { PROFILE, PROFILE_LINKS } from '../../../config/profile';

// Each topic is plain text. A topic can offer one button that opens a program
// from config/apps.js.
const HELP_TOPICS = [
    {
        id: 'welcome',
        title: 'Welcome',
        paragraphs: [
            `This is ${PROFILE.name}'s portfolio, built to look and work like Windows 95.`,
            'Everything on screen is a working window. Open About Me, Projects and Contact Me from the Desktop to see who Tyler is, what he has built and how to reach him.',
            'Pick a topic on the left to learn your way around.'
        ],
        action: { label: 'Open About Me', appId: 'aboutMe' }
    },
    {
        id: 'opening-programs',
        title: 'Opening programs',
        paragraphs: [
            'Double-click an icon on the Desktop to open it.',
            'The Start button in the bottom-left corner lists every program under Programs.',
            'My Computer holds everything on the site in one folder.',
            'On the keyboard, press Tab to move between Desktop icons and Enter to open one.'
        ],
        action: { label: 'Open My Computer', appId: 'myComputer' }
    },
    {
        id: 'windows',
        title: 'Moving and closing windows',
        paragraphs: [
            'Drag a window by its blue title bar to move it.',
            'The three buttons at the top-right of a window minimize, maximize and close it. Double-clicking the title bar also maximizes it.',
            'Every open window has a button on the Taskbar. Click it to switch to that window, or right-click it to minimize or close.'
        ]
    },
    {
        id: 'run',
        title: 'The Run box',
        paragraphs: [
            'Click Start, then Run..., type a command and press Enter.',
            'Try notepad, calc, control or winver.',
            `Every command is listed in ${RUN_COMMANDS_FILE_NAME}, in Windows Explorer under Computer Files.`
        ],
        action: { label: 'Show all commands', appId: 'runCommandsFile' }
    },
    // Only shown once a resume PDF is set in config/profile.js
    ...(PROFILE_LINKS.resume ? [{
        id: 'resume',
        title: "Finding Tyler's resume",
        paragraphs: [
            'Click Start, then Documents, then Resume.doc. The resume opens as a PDF in a new browser tab.',
            'You can also type resume into the Run box, or open Resume Printer in the Printers folder.'
        ],
        action: { label: 'Open Printers', appId: 'printers' }
    }] : []),
    {
        id: 'contact',
        title: 'Contacting Tyler',
        paragraphs: [
            'Open Contact Me on the Desktop to send a message with the contact form.',
            'The same window has links to LinkedIn and GitHub.'
        ],
        action: { label: 'Open Contact Me', appId: 'contact' }
    },
    {
        id: 'touch',
        title: 'Using a phone or tablet',
        paragraphs: [
            'Tap an icon once to open it. There is no need to double-tap.',
            'Windows open full-screen on small screens. Use the buttons at the top-right of a window to close it.'
        ]
    }
];

const Help = ({ onOpenWindow }) => {
    const [topicId, setTopicId] = useState(HELP_TOPICS[0].id);
    const topic = HELP_TOPICS.find((entry) => entry.id === topicId) || HELP_TOPICS[0];

    return (
        <div className="help">
            <ul className="help-topics win95-inset" aria-label="Help topics">
                {HELP_TOPICS.map((entry) => (
                    <li key={entry.id}>
                        <button
                            type="button"
                            className={`help-topic ${entry.id === topic.id ? 'selected' : ''}`}
                            aria-current={entry.id === topic.id ? 'true' : undefined}
                            onClick={() => setTopicId(entry.id)}
                        >
                            <img src={helpPageIcon} alt="" />
                            <span>{entry.title}</span>
                        </button>
                    </li>
                ))}
            </ul>

            <div className="help-content win95-inset">
                <h2>{topic.title}</h2>
                {topic.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
                {topic.action && (
                    <button
                        type="button"
                        className="win95-button"
                        onClick={() => onOpenWindow && onOpenWindow(appWindow(topic.action.appId))}
                    >
                        {topic.action.label}
                    </button>
                )}
            </div>
        </div>
    );
};

export default Help;
