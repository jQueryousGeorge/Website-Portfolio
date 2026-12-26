import React, { useState } from 'react';
import '../shared/Win95Controls.scss';
import './Help.scss';
import helpBookIcon from '../../../assets/icons/win95/help_book_16.png';
import helpQuestionIcon from '../../../assets/icons/win95/help_question_16.png';
import { RUN_COMMANDS_FILE_NAME, appWindow } from '../../../config/apps';
import { PROFILE, PROFILE_LINKS } from '../../../config/profile';
import { ACKNOWLEDGEMENT_LINES } from '../../../config/legal';

// Each topic is plain text. A topic can offer one button that opens a program
// from config/apps.js.
const HELP_TOPICS = [
    {
        id: 'welcome',
        title: 'Welcome',
        paragraphs: [
            `This is ${PROFILE.name}'s portfolio, built to look and work like Windows 95.`,
            'Everything on screen is a working window. Open "About Me", "Projects", and "Contact Me" from the Desktop to see who Tyler is, what he has built, and how to reach him.',
            'For more Help tips, just pick a topic on the left to learn your way around the computer, or just click the "Next" button below to move on to the next Help topic.'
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
            'The three buttons at the top-right of a window -- minimize, maximize, and close, close the app. Double-clicking the title bar also maximizes it.',
            'Every open window has a button on the Taskbar. Click it to switch to that window, or right-click it to minimize or close it from the Taskbar.'
        ]
    },
    {
        id: 'run',
        title: 'The Run box',
        paragraphs: [
            'Try out the Windows Run Application! Go to the Start Menu -> Click the "Run" app/icon, then type a command and press Enter.',
            'Try these commands: "notepad", "calc", "control", or "winver".',
            `Every command is listed in a document,  "${RUN_COMMANDS_FILE_NAME}", in my computer files folder. To access it, go to Windows Explorer and open "Computer Files" (or just click the wee button below haha).`
        ],
        action: { label: 'Show all commands', appId: 'runCommandsFile' }
    },
    // Only shown once a resume PDF is set in `config/profile`.js
    ...(PROFILE_LINKS.resume ? [{
        id: 'resume',
        title: "Finding Tyler's resume",
        paragraphs: [
            'Click Start, then Documents, then "Resume.doc". The resume opens as a PDF in a new browser tab.',
            'You can also use the "resume" command inside the Run applicartion -- OR, open the resume using the printing service (Start -> Settings -> Printers, then click "Resume Printer" to print the resume!'
        ],
        action: { label: 'Open Printers', appId: 'printers' }
    }] : []),
    {
        id: 'contact',
        title: 'Contacting Tyler',
        paragraphs: [
            'Need to get ahold of me? Open "Contact Me" on the Desktop to send me a message (an email) using the quick-and-easy contact form.',
            '** TIP : the Contact Me application has two shortcuts (links) to my LinkedIn and GitHub!'
        ],
        action: { label: 'Open Contact Me', appId: 'contact' }
    },
    {
        id: 'touch',
        title: 'Using a phone or tablet',
        paragraphs: [
            'Using mobile? Tap any icon *once* to open it. There is no need to double-tap.',
            'On mobile, app windows open in full-screen. Use the buttons in the top-right corner as you would on a desktop to close the opened window.'
        ]
    },
    {
        id: 'shut-down',
        title: 'Shutting down and restarting',
        paragraphs: [
            'Ready to log off?',
            'Click Start, then Shut Down... to either shut down, restart, restart in MS-DOS mode, or sign off and log back on again.',
            'Nothing is ever lost on sign-off (*** assuming you do not refresh the entire webpage)! Click anywhere on the "safe to turn off" screen (after shutting down), or type "RESTART" if youre in MS-DOS mode, to come back.',
            'The log-on box is only for show! Any username or any password you enter is NOT acknowledged -- you do not even need to enter a username or password at all when signing in; just click "Log In"! Again, this feature is just for show and nothing you type is saved.'
        ]
    },
    {
        id: 'about-site',
        title: 'About this site',
        icon: 'question',
        paragraphs: ACKNOWLEDGEMENT_LINES
    }
];

// Index and Find are drawn to match Windows 95 Help but are not used here.
const HELP_TABS = ['Contents', 'Index', 'Find'];

const Help = ({ onOpenWindow, onCloseWindow }) => {
    const [topicId, setTopicId] = useState(HELP_TOPICS[0].id);
    const index = Math.max(0, HELP_TOPICS.findIndex((entry) => entry.id === topicId));
    const topic = HELP_TOPICS[index];

    // Next walks down the list and wraps back to the first topic.
    const showNext = () => setTopicId(HELP_TOPICS[(index + 1) % HELP_TOPICS.length].id);

    return (
        <div className="help">
            <div className="help-tabs" aria-hidden="true">
                {HELP_TABS.map((tab, tabIndex) => (
                    <span key={tab} className={`help-tab ${tabIndex === 0 ? 'active' : ''}`}>{tab}</span>
                ))}
            </div>

            <div className="help-page">
                <p className="help-hint">Click a topic to read it, or click Next to go through them in order.</p>

                <div className="help-panes">
                    <ul className="help-topics win95-inset" aria-label="Help topics">
                        {HELP_TOPICS.map((entry) => (
                            <li key={entry.id}>
                                <button
                                    type="button"
                                    className={`help-topic ${entry.id === topic.id ? 'selected' : ''}`}
                                    aria-current={entry.id === topic.id ? 'true' : undefined}
                                    onClick={() => setTopicId(entry.id)}
                                >
                                    <img src={entry.icon === 'question' ? helpQuestionIcon : helpBookIcon} alt="" />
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
                            <div className="help-shortcut">
                                <button
                                    type="button"
                                    className="win95-button"
                                    onClick={() => onOpenWindow && onOpenWindow(appWindow(topic.action.appId))}
                                >
                                    {topic.action.label}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="help-actions">
                <button type="button" className="win95-button" onClick={showNext}>Next</button>
                <button type="button" className="win95-button" onClick={() => onCloseWindow && onCloseWindow()}>Cancel</button>
            </div>
        </div>
    );
};

export default Help;
