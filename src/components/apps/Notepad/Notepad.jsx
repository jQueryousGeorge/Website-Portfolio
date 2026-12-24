import React, { useState } from 'react';
import './Notepad.scss';
import MenuBar from '../shared/MenuBar';
import { downloadTextFile } from '../../../utils/download';
import { NO_AUTOFILL } from '../../../config/legal';

// initialText, fileName and readOnly let Notepad show a built-in file (for
// example commands-for-run-program.txt). With no props it is a blank notepad.
//
// File > Save As... is the only menu that does something: it saves what was
// typed as a .txt file on the visitor's own device. Edit, Search and Help are
// drawn to match Windows 95 Notepad.
const Notepad = ({ initialText = '', fileName = 'untitled.txt', readOnly = false }) => {
    const [text, setText] = useState(initialText);

    const menus = [
        { label: 'File', items: [{ label: 'Save As...', onClick: () => downloadTextFile(text, fileName) }] },
        'Edit',
        'Search',
        'Help'
    ];

    return (
        <div className="notepad-container">
            <MenuBar menus={menus} />
            <textarea
                className="notepad-textarea"
                value={text}
                onChange={(e) => { if (!readOnly) setText(e.target.value); }}
                readOnly={readOnly}
                aria-label={fileName}
                wrap="off"
                {...NO_AUTOFILL}
            />
        </div>
    );
};

export default Notepad;
