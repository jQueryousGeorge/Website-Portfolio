import React, { useEffect, useRef, useState } from 'react';
import './Session.scss';
import { NO_AUTOFILL } from '../../config/legal';

const PROMPT = 'C:\\>';
const MAX_INPUT_LENGTH = 40;
const MAX_LINES = 200; // older lines scroll away, so the screen can never grow without limit

const HINT = 'Type RESTART and press Enter to return to Windows.';

const BANNER = [
    'Microsoft(R) Windows 95',
    '   (C)Copyright Microsoft Corp 1981-1995.',
    '',
    'You are in MS-DOS mode. ' + HINT,
    'Type HELP to see every command.',
    ''
];

// The whole MS-DOS "computer". This is a fixed list: the typed text is trimmed,
// lower-cased and looked up here. It is shown back as plain text and is never
// run, evaluated, stored or sent anywhere.
const COMMANDS = {
    help: () => [
        'RESTART   Returns to Windows (WIN and EXIT do the same).',
        'DIR       Lists the files in this folder.',
        'VER       Shows the Windows version.',
        'CLS       Clears the screen.',
        'HELP      Shows this list.'
    ],
    ver: () => ['', 'Windows 95. [Version 4.00.950]', ''],
    dir: () => [
        ' Volume in drive C is PORTFOLIO',
        ' Directory of C:\\',
        '',
        'WINDOWS        <DIR>        08-24-95  9:50a',
        'PROJECTS       <DIR>        08-24-95  9:50a',
        'RESUME   DOC        30,720  12-01-25  2:44a',
        'AUTOEXEC BAT            95  08-24-95  9:50a',
        '         2 file(s)         30,815 bytes',
        '         2 dir(s)     640,000 bytes free'
    ]
};

const RESTART_WORDS = ['restart', 'win', 'exit'];

// "Restart the computer in MS-DOS mode". There are four ways back to Windows so
// nobody can get stuck here: type RESTART (or WIN or EXIT), press Esc, use the
// "Return to Windows" button, or reload the page.
const MsDosPrompt = ({ onRestart }) => {
    const [lines, setLines] = useState(BANNER);
    const [value, setValue] = useState('');
    const inputRef = useRef(null);
    const endRef = useRef(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onRestart();
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onRestart]);

    // Keep the newest line in view
    useEffect(() => {
        if (endRef.current && typeof endRef.current.scrollIntoView === 'function') {
            endRef.current.scrollIntoView({ block: 'end' });
        }
    }, [lines]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const typed = value.slice(0, MAX_INPUT_LENGTH);
        const command = typed.trim().toLowerCase();
        setValue('');

        if (RESTART_WORDS.includes(command)) {
            onRestart();
            return;
        }

        if (command === 'cls') {
            setLines([]);
            return;
        }

        let output;
        if (command === '') {
            output = [];
        } else if (Object.prototype.hasOwnProperty.call(COMMANDS, command)) {
            output = COMMANDS[command]();
        } else {
            output = ['Bad command or file name', HINT];
        }

        setLines((previous) => [...previous, `${PROMPT}${typed}`, ...output, ''].slice(-MAX_LINES));
    };

    return (
        <div className="session-screen dos" onClick={() => inputRef.current && inputRef.current.focus()}>
            <div className="dos-bar">
                <span>MS-DOS mode</span>
                <button type="button" className="dos-return" onClick={onRestart}>Return to Windows</button>
            </div>

            <div className="dos-output" aria-live="polite">
                {lines.map((line, index) => (
                    // eslint-disable-next-line react/no-array-index-key
                    <div key={index} className="dos-line">{line || '\u00a0'}</div>
                ))}

                <form className="dos-input-row" onSubmit={handleSubmit}>
                    <label htmlFor="dos-input">{PROMPT}</label>
                    <input
                        id="dos-input"
                        ref={inputRef}
                        type="text"
                        value={value}
                        maxLength={MAX_INPUT_LENGTH}
                        onChange={(e) => setValue(e.target.value)}
                        autoFocus
                        {...NO_AUTOFILL}
                    />
                </form>
                <div ref={endRef} />
            </div>
        </div>
    );
};

export default MsDosPrompt;
