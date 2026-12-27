import React, { useEffect, useRef, useState } from 'react';
import './FolderView.scss';
import MenuBar from '../shared/MenuBar';
import { isTouchDevice } from '../../../utils/device';
import { APPS, appLabel, appWindow } from '../../../config/apps';

// Turns a list of app ids from config/apps.js into FolderView items.
export function appItems(appIds, onOpenWindow) {
    return appIds.map((appId) => ({
        id: appId,
        label: appLabel(appId),
        icon: APPS[appId].icon,
        glyph: APPS[appId].glyph,
        onOpen: () => onOpenWindow && onOpenWindow(appWindow(appId))
    }));
}

// A Windows 95 folder window body: a white pane of large icons with a status
// bar underneath. Items open on double-click, on a single tap on touch screens,
// and with Enter or Space from the keyboard.
//
// items: [{ id, label, icon, glyph, onOpen }]
// statusText: replaces the object count in the status bar. Pass null for no status bar.
// onSelect: called with the id of the icon picked with a single click, or null
// menus: the labels in the menu bar (for show only). Pass null for no menu bar.
export const FOLDER_MENUS = ['File', 'Edit', 'View', 'Help'];

const FolderView = ({ items, statusText, onSelect, menus = FOLDER_MENUS }) => {
    const status = statusText !== undefined ? statusText : `${items.length} object(s)`;

    // The icon picked with a single click. It stays highlighted until it is
    // opened or the visitor clicks anywhere else, apart from a toolbar marked with
    // `data-keeps-selection` whose buttons act on the picked icon.
    const [selectedId, setSelectedId] = useState(null);
    const listRef = useRef(null);

    useEffect(() => {
        if (onSelect) onSelect(selectedId);
    }, [selectedId, onSelect]);

    useEffect(() => {
        if (selectedId === null) return undefined;
        const clearSelection = (e) => {
            const keeper = e.target instanceof Element ? e.target.closest('[data-keeps-selection]') : null;
            if (keeper && keeper.parentElement.contains(listRef.current)) return;
            const item = e.target instanceof Element ? e.target.closest('.folder-view-item') : null;
            if (!item || !listRef.current || !listRef.current.contains(item)) setSelectedId(null);
        };
        document.addEventListener('mousedown', clearSelection);
        return () => document.removeEventListener('mousedown', clearSelection);
    }, [selectedId]);

    const open = (item) => {
        setSelectedId(null);
        item.onOpen();
    };

    return (
        <div className="folder-view">
            {menus && <MenuBar menus={menus} />}
            <div className="folder-view-list" ref={listRef}>
                {items.map((item) => (
                    <div
                        key={item.id}
                        className={`folder-view-item ${selectedId === item.id ? 'selected' : ''}`}
                        role="button"
                        tabIndex={0}
                        title={item.label}
                        onClick={() => { if (isTouchDevice()) open(item); else setSelectedId(item.id); }}
                        onDoubleClick={() => open(item)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                open(item);
                            }
                        }}
                    >
                        <div className="folder-view-icon">
                            {item.icon ? <img src={item.icon} alt="" /> : <span aria-hidden="true">{item.glyph || '📄'}</span>}
                        </div>
                        <div className="folder-view-label">{item.label}</div>
                    </div>
                ))}
            </div>
            {status !== null && <div className="folder-view-status">{status}</div>}
        </div>
    );
};

export default FolderView;
