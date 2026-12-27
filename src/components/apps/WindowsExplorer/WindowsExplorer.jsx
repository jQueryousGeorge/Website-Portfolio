import React, { useEffect, useMemo, useState } from 'react';
import './WindowsExplorer.scss';
import ExplorerToolbar from './ExplorerToolbar';
import FolderTree from './FolderTree';
import FolderView, { appItems } from '../FolderView/FolderView';
import MenuBar from '../shared/MenuBar';
import folderIcon from '../../../assets/icons/folder.ico';
import resumeIcon from '../../../assets/icons/win95/resume.png';
import webLinkIcon from '../../../assets/icons/explorer/mshtml_32537.ico';
import { PROFILE_LINKS, openResume } from '../../../config/profile';
import { folderSizeText } from './fileSizes';
import {
    APPS, DESKTOP_APP_IDS, EXPLORER_ROOT_PATH, RUN_COMMANDS_FILE_ICON, RUN_COMMANDS_FILE_NAME, appLabel, appWindow
} from '../../../config/apps';

const EXPLORER_MENUS = ['File', 'Edit', 'View', 'Tools', 'Help'];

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
        // Opens the resume PDF. Left out if no resume is set in config/profile.js.
        ...(PROFILE_LINKS.resume ? [{ id: 'resume', type: 'resume', name: 'Resume.doc', icon: resumeIcon }] : []),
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

// The parts every Explorer window shares: menus, toolbar, the All Folders tree on
// the left and the open folder on the right.
//
// size: the folder's size for the status bar, such as '2.50MB'
// folderName: shown in "Contents of '...'"
// treeId: the highlighted entry in the All Folders tree
// onGoTo: called with 'desktop' or 'cDrive', which both show the Desktop folder
// onUp: goes up one folder. Leave it out at the top, which greys out the button.
const ExplorerFrame = ({ folderName, items, size, treeId, onGoTo, onUp, onOpenWindow }) => {
    const [selectedId, setSelectedId] = useState(null);

    const openApp = (appId) => onOpenWindow && onOpenWindow(appWindow(appId));
    const goTo = (target) => (target === 'desktop' || target === 'cDrive' ? onGoTo(target) : openApp(target));

    return (
        <div className="explorer-container">
            <MenuBar menus={EXPLORER_MENUS} />
            <ExplorerToolbar
                onGoTo={goTo}
                onUp={onUp}
                // Nothing can ever be deleted: the button only shows an error
                onDelete={selectedId === null ? undefined : () => openApp('taskFailedError')}
            />
            <div className="explorer-panes">
                <div className="explorer-pane explorer-tree-pane">
                    <div className="explorer-pane-title">All Folders</div>
                    <FolderTree selectedId={treeId} onGoTo={goTo} />
                </div>
                <div className="explorer-pane explorer-contents-pane">
                    <div className="explorer-pane-title">Contents of &apos;{folderName}&apos;</div>
                    <FolderView key={folderName} items={items} menus={null} statusText={null} onSelect={setSelectedId} />
                </div>
            </div>
            <div className="explorer-status">
                <span>{items.length} object(s)</span>
                <span>{size} (Disk free space: 1.91GB)</span>
            </div>
        </div>
    );
};

const WindowsExplorer = ({ onOpenWindow, onTitleChange }) => {
    const [path, setPath] = useState([]); // folder ids beneath Desktop
    const [treeId, setTreeId] = useState('desktop');

    const folders = useMemo(() => resolveFolders(path), [path]);
    const currentFolder = folders[folders.length - 1];
    const title = `Exploring - ${[EXPLORER_ROOT_PATH, ...folders.slice(1).map((folder) => folder.name)].join('\\')}`;

    // The title bar follows the open folder
    useEffect(() => {
        if (onTitleChange) onTitleChange(title);
    }, [title, onTitleChange]);

    const items = currentFolder.children.map((entry) => ({
        id: entry.id,
        label: entry.name,
        icon: entry.type === 'folder' ? folderIcon : entry.icon,
        onOpen: () => {
            if (entry.type === 'folder') {
                setPath([...folders.slice(1).map((folder) => folder.id), entry.id]);
            } else if (entry.type === 'resume') {
                openResume();
            } else if (onOpenWindow) {
                onOpenWindow(appWindow(entry.appId));
            }
        }
    }));

    const goUp = () => setPath(folders.slice(1, -1).map((folder) => folder.id));

    return (
        <ExplorerFrame
            folderName={currentFolder.name}
            items={items}
            size={folderSizeText(currentFolder.children)}
            treeId={treeId}
            onGoTo={(target) => {
                setTreeId(target);
                setPath([]);
            }}
            onUp={folders.length > 1 ? goUp : undefined}
            onOpenWindow={onOpenWindow}
        />
    );
};

// The web links in Online Services. Each opens in a new browser tab. The addresses
// come from config/profile.js, and a link left blank there is not listed.
const ONLINE_SERVICES_LINKS = [
    { id: 'github', label: 'GitHub', url: PROFILE_LINKS.github },
    { id: 'linkedin', label: 'LinkedIn', url: PROFILE_LINKS.linkedin }
]
    .filter((link) => link.url)
    .map(({ id, label, url }) => ({
        id,
        label,
        icon: webLinkIcon,
        onOpen: () => window.open(url, '_blank', 'noopener,noreferrer')
    }));

// A second Explorer window that only ever shows the Online Services folder. Going
// to the Desktop from here opens the main Explorer window.
export const OnlineServices = ({ onOpenWindow }) => (
    <ExplorerFrame
        folderName="Online Services"
        items={[...appItems(['internetExplorer'], onOpenWindow), ...ONLINE_SERVICES_LINKS]}
        size={folderSizeText([{ id: 'internetExplorer', type: 'app', appId: 'internetExplorer' }])}
        treeId="onlineServices"
        onGoTo={() => onOpenWindow && onOpenWindow(appWindow('windowsExplorer'))}
        onOpenWindow={onOpenWindow}
    />
);

export default WindowsExplorer;
