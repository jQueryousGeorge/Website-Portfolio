import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import './StartMenu.scss';
import { PROFILE_LINKS } from '../../../../config/profile';
import { APPS, appLabel, appWindow } from '../../../../config/apps';
import gamesIcon from '../../../../assets/icons/games.ico';
import resumeIcon from '../../../../assets/icons/win95/resume.png';
import documentsFolderIcon from '../../../../assets/icons/documents_folder.ico';
import programsIcon from '../../../../assets/icons/programs.png';
import settingsIcon from '../../../../assets/icons/settings.svg';
import helpIcon from '../../../../assets/icons/help.png';
import shutDownIcon from '../../../../assets/icons/shut_down.png';
import findIcon from '../../../../assets/icons/win95/find_16.png';

// A menu entry that opens one of the programs in config/apps.js.
const appItem = (id, appId, label) => {
    const app = APPS[appId];
    return {
        id,
        appId,
        label: label || appLabel(appId),
        icon: app.icon ? <img src={app.icon} alt="" /> : (app.glyph || '📄')
    };
};

const MENU_ITEMS = [
    {
        id: 'programs',
        label: 'Programs',
        icon: <img src={programsIcon} alt="" />,
        hasSubmenu: true,
        submenu: [
            appItem('notepad', 'notepad'),
            appItem('wordpad', 'wordpad'),
            appItem('internet-explorer', 'internetExplorer'),
            appItem('calculator', 'calculator'),
            appItem('explorer-shortcut', 'windowsExplorer'),
            appItem('welcome', 'welcome'),
            {
                id: 'games',
                label: 'Games',
                icon: <img src={gamesIcon} alt="" className="menu-icon--large" />,
                hasSubmenu: true,
                submenu: [
                    appItem('solitaire', 'solitaire', "Solitaire '95 (Microsoft Store)"),
                    appItem('minesweeper', 'minesweeper', 'Minesweeper (Microsoft Store)')
                ]
            },
            { type: 'separator' },
            appItem('about-me', 'aboutMe'),
            appItem('projects', 'projects', 'My Projects'),
            appItem('contact', 'contact', 'Contact'),
            appItem('skills', 'skills')
        ]
    },
    // Documents only shows once a resume PDF is set in src/config/profile.js
    ...(PROFILE_LINKS.resume ? [{
        id: 'documents',
        label: 'Documents',
        icon: <img src={documentsFolderIcon} alt="" />,
        hasSubmenu: true,
        submenu: [
            { id: 'resume', label: 'Resume.doc', icon: <img src={resumeIcon} alt="" /> }
        ]
    }] : []),
    {
        id: 'settings',
        label: 'Settings',
        icon: <img src={settingsIcon} alt="" />,
        hasSubmenu: true,
        submenu: [
            appItem('control-panel', 'controlPanel'),
            appItem('printers', 'printers')
        ]
    },
    {
        id: 'find',
        label: 'Find',
        icon: <img src={findIcon} alt="" />,
        hasSubmenu: true,
        submenu: [
            appItem('find-files', 'windowsExplorer', 'Files or Folders...'),
            appItem('find-computer', 'myComputer', 'Computer...')
        ]
    },
    { ...appItem('help', 'help', 'Help'), icon: <img src={helpIcon} alt="" /> },
    appItem('run', 'run', 'Run...'),
    { type: 'separator' },
    { id: 'shutdown', label: 'Shut Down...', icon: <img src={shutDownIcon} alt="" /> }
];

// The Start menu sits this far above the bottom of the screen (StartMenu.scss).
const MENU_BOTTOM_GAP = 30;

const ITEM_SELECTOR = ':scope > [role="menuitem"]';

function focusFirstItem(menuEl) {
    const first = menuEl && menuEl.querySelector(ITEM_SELECTOR);
    if (first) first.focus();
}

// One fly-out menu. It opens level with the item that owns it, as in Windows
// 95, and is then nudged up (or left) just far enough to stay on screen, so a
// long menu such as Programs or Games is never cut off by the Taskbar.
//
// `focusFirst` is set when the menu was opened from the keyboard: the first
// entry then takes the focus.
const Submenu = ({ level, focusFirst, children }) => {
    const ref = useRef(null);
    const focusFirstRef = useRef(focusFirst);
    const [shift, setShift] = useState(null);

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const limit = window.innerHeight - MENU_BOTTOM_GAP;
        // While the Start menu is still sliding in, everything inside it is
        // drawn a few pixels low. Take that out of the measurement.
        const menu = el.closest('.start-menu');
        const drift = menu ? Math.max(0, menu.getBoundingClientRect().bottom - limit) : 0;
        const overflowY = rect.bottom - drift - limit;
        const overflowX = rect.right - window.innerWidth;
        const up = overflowY > 0 ? Math.min(overflowY, Math.max(0, rect.top - drift)) : 0;
        const left = overflowX > 0 ? Math.min(overflowX, Math.max(0, rect.left)) : 0;
        if (up > 0 || left > 0) setShift({ up, left });
        if (focusFirstRef.current) focusFirstItem(el);
    }, []);

    return (
        <div
            ref={ref}
            className={`submenu level-${level}`}
            role="menu"
            style={shift ? { top: -2 - shift.up, left: `calc(100% - ${shift.left}px)` } : undefined}
            onMouseDown={(e) => {
                e.stopPropagation();
                if (e.nativeEvent && typeof e.nativeEvent.stopPropagation === 'function') {
                    e.nativeEvent.stopPropagation();
                }
            }}
        >
            {children}
        </div>
    );
};

// `openedByKeyboard` puts the focus on the first entry when the menu opens. The
// arrow keys then move through it, Enter or Space opens an entry, Right and Left
// go in and out of a fly-out, and Esc closes the menu.
const StartMenu = ({ isOpen, openedByKeyboard = false, onClose, onOpenWindow, onShutDown }) => {
    const [activeSubmenuByLevel, setActiveSubmenuByLevel] = useState({});
    const contentRef = useRef(null);
    // True while the last fly-out was opened with a key rather than the mouse
    const [keyboardNav, setKeyboardNav] = useState(false);

    useEffect(() => {
        if (isOpen && openedByKeyboard) focusFirstItem(contentRef.current);
    }, [isOpen, openedByKeyboard]);

    useEffect(() => {
        if (!isOpen) return undefined;
        const handleEscape = (e) => {
            if (e.key !== 'Escape') return;
            onClose();
            const startButton = document.querySelector('.start-button');
            if (startButton) startButton.focus();
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    // Forget which submenus were open whenever the menu closes, so it always
    // reopens at the top level.
    useEffect(() => {
        if (!isOpen) setActiveSubmenuByLevel({});
    }, [isOpen]);

    const handleItemClick = (item, event) => {
        // If item has submenu, don't close menu, just show submenu
        if (item.hasSubmenu) {
            event.stopPropagation();
            return;
        }

        // Shut Down... opens the "Shut Down Windows" box (see App.jsx)
        if (item.id === 'shutdown') {
            onClose();
            if (onShutDown) onShutDown();
            return;
        }

        // Resume opens the PDF in a new tab
        if (item.id === 'resume') {
            window.open(PROFILE_LINKS.resume, '_blank', 'noopener,noreferrer');
            onClose();
            return;
        }

        // Everything else opens a program from the app list
        if (item.appId) {
            onOpenWindow(appWindow(item.appId));
        }
        onClose();
    };

    const handleMouseEnter = (item, level) => {
        setActiveSubmenuByLevel((prev) => {
            const next = {};
            // keep levels up to current level (not including current)
            for (const key in prev) {
                const numericKey = Number(key);
                if (!Number.isNaN(numericKey) && numericKey < level) {
                    next[numericKey] = prev[numericKey];
                }
            }
            // only set current level if item has a submenu
            if (item && item.hasSubmenu) {
                next[level] = item.id;
            }
            return next;
        });
    };

    const handleItemKeyDown = (event, item, level) => {
        // A key pressed inside a fly-out also bubbles through the entry that owns it
        if (event.target !== event.currentTarget) return;
        const el = event.currentTarget;
        const siblings = [...el.parentElement.querySelectorAll(ITEM_SELECTOR)];
        const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        const isEnter = event.key === 'Enter' || event.key === ' ';

        if (step) {
            const next = (siblings.indexOf(el) + step + siblings.length) % siblings.length;
            siblings[next].focus();
        } else if (item.hasSubmenu && (isEnter || event.key === 'ArrowRight')) {
            const openFlyout = el.querySelector(':scope > [role="menu"]');
            if (openFlyout) {
                focusFirstItem(openFlyout); // already opened by the mouse
            } else {
                setKeyboardNav(true);
                handleMouseEnter(item, level);
            }
        } else if (isEnter) {
            handleItemClick(item, event);
        } else if (event.key === 'ArrowLeft' && level > 0) {
            el.parentElement.closest('[role="menuitem"]').focus();
            handleMouseEnter(null, level - 1);
        } else {
            return;
        }
        event.preventDefault();
    };

    const renderMenuItem = (item, level = 0, index = 0) => {
        if (item.type === 'separator') {
            return <div key={`separator-${level}-${index}`} className="menu-separator" role="separator" />;
        }

        const isActiveAtLevel = activeSubmenuByLevel[level] === item.id;

        return (
            <div
                key={item.id}
                className={`menu-item ${item.hasSubmenu ? 'has-submenu' : ''} ${isActiveAtLevel ? 'active' : ''}`}
                onClick={(e) => handleItemClick(item, e)}
                onMouseEnter={() => { setKeyboardNav(false); handleMouseEnter(item, level); }}
                onKeyDown={(e) => handleItemKeyDown(e, item, level)}
                role="menuitem"
                tabIndex={-1}
                aria-label={item.label}
                aria-haspopup={item.hasSubmenu ? 'menu' : undefined}
                aria-expanded={item.hasSubmenu ? isActiveAtLevel : undefined}
            >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
                {item.hasSubmenu && <span className="submenu-arrow">▶</span>}

                {item.hasSubmenu && isActiveAtLevel && item.submenu && (
                    <Submenu level={level + 1} focusFirst={keyboardNav}>
                        {item.submenu.map((subItem, subIndex) => renderMenuItem(subItem, level + 1, subIndex))}
                    </Submenu>
                )}
            </div>
        );
    };

    if (!isOpen) return null;

    return (
        <>
            <div className="start-menu-overlay" onMouseDown={onClose} />
            <div
                className="start-menu"
                onMouseDown={(e) => {
                    e.stopPropagation();
                    if (e.nativeEvent && typeof e.nativeEvent.stopPropagation === 'function') {
                        e.nativeEvent.stopPropagation();
                    }
                }}
            >
                <div className="start-menu-sidebar">
                    <div className="sidebar-text">
                        <span>Windows</span>
                        <span className="version">95</span>
                    </div>
                </div>
                <div className="start-menu-content" ref={contentRef} role="menu" aria-label="Start menu">
                    {MENU_ITEMS.map((item, idx) => renderMenuItem(item, 0, idx))}
                </div>
            </div>
        </>
    );
};

export default StartMenu;
