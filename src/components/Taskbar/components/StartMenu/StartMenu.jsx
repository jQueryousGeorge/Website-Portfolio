import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import './StartMenu.scss';
import { PROFILE_LINKS } from '../../../../config/profile';
import { APPS, appLabel, appWindow } from '../../../../config/apps';
import gamesIcon from '../../../../assets/icons/games.ico';
import textDocumentIcon from '../../../../assets/icons/text_document.ico';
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
            { id: 'resume', label: 'Resume.doc', icon: <img src={textDocumentIcon} alt="" /> }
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

// One fly-out menu. It opens level with the item that owns it, as in Windows
// 95, and is then nudged up (or left) just far enough to stay on screen, so a
// long menu such as Programs or Games is never cut off by the Taskbar.
const Submenu = ({ level, children }) => {
    const ref = useRef(null);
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
    }, []);

    return (
        <div
            ref={ref}
            className={`submenu level-${level}`}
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

const StartMenu = ({ isOpen, onClose, onOpenWindow, onShutDown }) => {
    const [activeSubmenuByLevel, setActiveSubmenuByLevel] = useState({});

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

    const renderMenuItem = (item, level = 0, index = 0) => {
        if (item.type === 'separator') {
            return <div key={`separator-${level}-${index}`} className="menu-separator" />;
        }

        const isActiveAtLevel = activeSubmenuByLevel[level] === item.id;

        return (
            <div
                key={item.id}
                className={`menu-item ${item.hasSubmenu ? 'has-submenu' : ''} ${isActiveAtLevel ? 'active' : ''}`}
                onClick={(e) => handleItemClick(item, e)}
                onMouseEnter={() => handleMouseEnter(item, level)}
            >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
                {item.hasSubmenu && <span className="submenu-arrow">▶</span>}

                {item.hasSubmenu && isActiveAtLevel && item.submenu && (
                    <Submenu level={level + 1}>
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
                <div className="start-menu-content">
                    {MENU_ITEMS.map((item, idx) => renderMenuItem(item, 0, idx))}
                </div>
            </div>
        </>
    );
};

export default StartMenu;
