import React, { useState } from 'react';
import './WordPad.scss';
import MenuBar from '../shared/MenuBar';
import { downloadTextFile } from '../../../utils/download';
import { NO_AUTOFILL } from '../../../config/legal';

const FILE_NAME = 'document.txt';

// Ruler numbers, one per inch
const RULER_MARKS = [1, 2, 3, 4, 5, 6];

// WordPad. It does exactly what Notepad does: type text and save
// it as a .txt file on your own device with File > Save As... or the Save
// (floppy disk) button. The rest of the toolbar, the font boxes and the ruler
// are drawn to match Windows 95 WordPad and are for show only.
const WordPad = () => {
    const [text, setText] = useState('');

    const save = () => downloadTextFile(text, FILE_NAME);

    const menus = [
        { label: 'File', items: [{ label: 'Save As...', onClick: save }] },
        'Edit',
        'View',
        'Insert',
        'Format',
        'Help'
    ];

    return (
        <div className="wordpad">
            <MenuBar menus={menus} />

            <div className="wordpad-toolbar">
                <span className="wordpad-tool wordpad-tool--new" aria-hidden="true" />
                <span className="wordpad-tool wordpad-tool--open" aria-hidden="true" />
                <button
                    type="button"
                    className="wordpad-tool wordpad-tool--save"
                    title="Save"
                    aria-label="Save"
                    onClick={save}
                />
                <span className="wordpad-gap" aria-hidden="true" />
                <span className="wordpad-tool wordpad-tool--print" aria-hidden="true" />
                <span className="wordpad-tool wordpad-tool--find" aria-hidden="true" />
                <span className="wordpad-gap" aria-hidden="true" />
                <span className="wordpad-tool wordpad-tool--cut" aria-hidden="true" />
                <span className="wordpad-tool wordpad-tool--copy" aria-hidden="true" />
                <span className="wordpad-tool wordpad-tool--paste" aria-hidden="true" />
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
