import React, { useState } from 'react';
import './MenuBar.scss';

// The File / Edit / View / Help strip under a window's title bar.
//
// Most entries are for show, as in the reference screenshots: they are plain
// labels that do nothing. An entry becomes a real drop-down only when it is
// given `items`, e.g. { label: 'File', items: [{ label: 'Save As...', onClick }] }.
//
// menus: ['File', 'Edit', ...] or [{ label, items }]
const MenuBar = ({ menus }) => {
    const [openLabel, setOpenLabel] = useState(null);

    return (
        <div className="win95-menu-bar">
            {menus.map((menu) => {
                const label = typeof menu === 'string' ? menu : menu.label;
                const items = typeof menu === 'string' ? null : menu.items;
                const text = (
                    <>
                        <u>{label.charAt(0)}</u>
                        {label.slice(1)}
                    </>
                );

                if (!items || items.length === 0) {
                    return <span key={label} className="win95-menu-label">{text}</span>;
                }

                const isOpen = openLabel === label;
                return (
                    <div
                        key={label}
                        className="win95-menu"
                        onBlur={(e) => {
                            // Close when focus leaves this menu entirely
                            if (!e.currentTarget.contains(e.relatedTarget)) setOpenLabel(null);
                        }}
                    >
                        <button
                            type="button"
                            className={`win95-menu-label win95-menu-button ${isOpen ? 'open' : ''}`}
                            aria-haspopup="menu"
                            aria-expanded={isOpen}
                            aria-label={label}
                            onClick={() => setOpenLabel(isOpen ? null : label)}
                        >
                            {text}
                        </button>
                        {isOpen && (
                            <div className="win95-menu-dropdown" role="menu">
                                {items.map((item) => (
                                    <button
                                        key={item.label}
                                        type="button"
                                        role="menuitem"
                                        className="win95-menu-dropdown-item"
                                        onClick={() => {
                                            setOpenLabel(null);
                                            item.onClick();
                                        }}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default MenuBar;
