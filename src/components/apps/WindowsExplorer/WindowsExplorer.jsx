import React, { useMemo, useState } from 'react';
import './WindowsExplorer.scss';
import FolderView from '../FolderView/FolderView';
import MenuBar from '../shared/MenuBar';
import folderIcon from '../../../assets/icons/folder.ico';
import { APPS, DESKTOP_APP_IDS, RUN_COMMANDS_FILE_ICON, RUN_COMMANDS_FILE_NAME, appLabel, appWindow } from '../../../config/apps';

const EXPLORER_MENUS = ['File', 'Edit', 'View', 'Tools', 'Help'];
const ROOT_LABEL = 'C:\\Windows\\Users\\Tyler_Portfolio\\Desktop';

// The whole "file system" Windows Explorer can show. It is a fixed list written
// here in the code: nothing is read from a disk or a server, visitors cannot
// type a path, and every entry opens a program from config/apps.js.
// The Desktop's programs, with two changes: Windows Explorer is left out of its
// own listing (it is already open), and Skills is added after Projects so it is
// easy to find.
const EXPLORER_APP_IDS = DESKTOP_APP_IDS
    .filter((appId) => appId !== 'windowsExplorer')
    .flatMap((appId) => (appId === 'projects' ? [appId, 'skills'] : [appId]));

export const EXPLORER_TREE = {
    id: 'desktop',
    type: 'folder',
    name: 'Desktop',
    children: [
        ...EXPLORER_APP_IDS.map((appId) => ({
            id: appId,
            type: 'app',
            name: appLabel(appId),
            icon: APPS[appId].icon,
            appId
        })),
        {
            id: 'computer-files',
            type: 'folder',
            name: 'Computer Files',
            children: [
                {
                    id: 'run-commands-file',
                    type: 'app',
                    name: RUN_COMMANDS_FILE_NAME,
                    icon: RUN_COMMANDS_FILE_ICON,
                    appId: 'runCommandsFile'
                }
            ]
        }
    ]
};

// Walks the tree along a list of folder ids. Returns the list of folders
// visited, starting with the root. An id that does not match a folder stops the
// walk, so a bad path can only ever land on a real folder.
export function resolveFolders(path) {
    const folders = [EXPLORER_TREE];
    for (const folderId of path) {
        const current = folders[folders.length - 1];
        const next = current.children.find((child) => child.type === 'folder' && child.id === folderId);
        if (!next) break;
        folders.push(next);
    }
    return folders;
}

const WindowsExplorer = ({ onOpenWindow }) => {
    const [path, setPath] = useState([]); // folder ids beneath Desktop

    const folders = useMemo(() => resolveFolders(path), [path]);
    const currentFolder = folders[folders.length - 1];
    const pathString = [ROOT_LABEL, ...folders.slice(1).map((folder) => folder.name)].join('\\');

    const items = currentFolder.children.map((entry) => ({
        id: entry.id,
        label: entry.name,
        icon: entry.type === 'folder' ? folderIcon : entry.icon,
        onOpen: () => {
            if (entry.type === 'folder') {
                setPath([...folders.slice(1).map((folder) => folder.id), entry.id]);
            } else if (onOpenWindow) {
                onOpenWindow(appWindow(entry.appId));
            }
        }
    }));

    const goUp = () => setPath(folders.slice(1, -1).map((folder) => folder.id));

    return (
        <div className="explorer-container">
            <MenuBar menus={EXPLORER_MENUS} />
            <div className="explorer-toolbar">
                <button className="win95-button" onClick={goUp} disabled={folders.length === 1}>Up</button>
                <div className="explorer-path">{pathString}</div>
            </div>
            <FolderView items={items} menus={null} />
        </div>
    );
};

export default WindowsExplorer;
