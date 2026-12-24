import React, { useState } from 'react';
import './WordPad.scss';
import MenuBar from '../shared/MenuBar';
import { downloadTextFile } from '../../../utils/download';
import { NO_AUTOFILL } from '../../../config/legal';

const FILE_NAME = 'document.txt';

// Ruler numbers, one per inch
const RULER_MARKS = [1, 2, 3, 4, 5, 6];

// Text Editor (WordPad). It does exactly what Notepad does: type text and save
// it as a .txt file on your own device with File > Save As... The toolbar, font
// boxes and ruler are drawn to match Windows 95 WordPad and are for show only.
const WordPad = () => {
    const [text, setText] = useState('');

    const menus = [
        { label: 'File', items: [{ label: 'Save As...', onClick: () => downloadTextFile(text, FILE_NAME) }] },
        'Edit',
        'View',
        'Insert',
        'Format',
        'Help'
    ];

    return (
        <div className="wordpad">
            <MenuBar menus={menus} />

            <div className="wordpad-toolbar" aria-hidden="true">
                <span className="wordpad-tool wordpad-tool--new" />
                <span className="wordpad-tool wordpad-tool--open" />
                <span className="wordpad-tool wordpad-tool--save" />
                <span className="wordpad-gap" />
                <span className="wordpad-tool wordpad-tool--print" />
                <span className="wordpad-tool wordpad-tool--find" />
                <span className="wordpad-gap" />
                <span className="wordpad-tool wordpad-tool--cut" />
                <span className="wordpad-tool wordpad-tool--copy" />
                <span className="wordpad-tool wordpad-tool--paste" />
            </div>

            <div className="wordpad-format" aria-hidden="true">
                <span className="wordpad-select wordpad-select--font">Arial</span>
                <span className="wordpad-select wordpad-select--size">10</span>
                <span className="wordpad-gap" />
                <span className="wordpad-tool wordpad-letter wordpad-letter--bold">B</span>
                <span className="wordpad-tool wordpad-letter wordpad-letter--italic">I</span>
                <span className="wordpad-tool wordpad-letter wordpad-letter--underline">U</span>
                <span className="wordpad-gap" />
                <span className="wordpad-tool wordpad-align wordpad-align--left pressed" />
                <span className="wordpad-tool wordpad-align wordpad-align--center" />
                <span className="wordpad-tool wordpad-align wordpad-align--right" />
            </div>

            <div className="wordpad-ruler" aria-hidden="true">
                {RULER_MARKS.map((mark) => (
                    <span key={mark} className="wordpad-ruler-inch">{mark}</span>
                ))}
            </div>

            <textarea
                className="wordpad-page"
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-label="Document"
                {...NO_AUTOFILL}
            />

            <div className="wordpad-status">For Help, press F1</div>
        </div>
    );
};

export default WordPad;
