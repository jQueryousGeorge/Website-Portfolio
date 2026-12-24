import React from 'react';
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
// menus: the labels in the menu bar (for show only). Pass null for no menu bar.
export const FOLDER_MENUS = ['File', 'Edit', 'View', 'Help'];

const FolderView = ({ items, statusText, menus = FOLDER_MENUS }) => {
    const status = statusText !== undefined ? statusText : `${items.length} object(s)`;

    return (
        <div className="folder-view">
            {menus && <MenuBar menus={menus} />}
            <div className="folder-view-list">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="folder-view-item"
                        role="button"
                        tabIndex={0}
                        title={item.label}
                        onClick={() => { if (isTouchDevice()) item.onOpen(); }}
                        onDoubleClick={() => item.onOpen()}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                item.onOpen();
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
            <div className="folder-view-status">{status}</div>
        </div>
    );
};

export default FolderView;
