import React, { useState, useRef } from 'react';
import './Notepad.scss';

// initialText, fileName and readOnly let Notepad show a built-in file (for
// example commands-for-run-program.txt). With no props it is a blank notepad.
const Notepad = ({ initialText = '', fileName = 'untitled.txt', readOnly = false }) => {
    const [text, setText] = useState(initialText);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const textareaRef = useRef(null);

    // Handle text change
    const handleTextChange = (e) => {
        if (readOnly) return;
        setText(e.target.value);
    };

    // Save file as .txt
    const handleSave = () => {
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        setIsMenuOpen(false);
    };

    // Toggle menu
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // Close menu when clicking outside
    const handleMenuBlur = () => {
        setTimeout(() => setIsMenuOpen(false), 200);
    };

    // Get text statistics
    const lineCount = text.split('\n').length;
    const charCount = text.length;

    return (
        <div className="notepad-container">
            {/* Menu Bar */}
            <div className="notepad-menu-bar">
                <div className="menu-item" onBlur={handleMenuBlur}>
                    <button 
                        className="menu-button" 
                        onClick={toggleMenu}
                    >
                        Save...
                    </button>
                    {isMenuOpen && (
                        <div className="menu-dropdown">
                            <button 
                                className="menu-dropdown-item" 
                                onClick={handleSave}
                            >
                                Save As...
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Text Area */}
            <textarea
                ref={textareaRef}
                className="notepad-textarea"
                value={text}
                onChange={handleTextChange}
                readOnly={readOnly}
                aria-label={fileName}
                placeholder={readOnly ? '' : 'Type your text here...'}
                spellCheck={false}
            />

            {/* Status Bar */}
            <div className="notepad-status-bar">
                {readOnly && <span>Read-only</span>}
                <span>Ln {lineCount}, Ch {charCount}</span>
            </div>
        </div>
    );
};

export default Notepad;

