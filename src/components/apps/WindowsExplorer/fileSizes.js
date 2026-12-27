import { APPS_FOLDER_APP_IDS, MY_COMPUTER_APP_IDS } from '../../../config/apps';
import { RECYCLE_BIN_TOTAL_BYTES } from '../RecycleBin/RecycleBin';

// Made-up but believable Windows 95 sizes, in KB, for Explorer's status bar.
// The Recycle Bin's is the real total of the files it lists.
export const SIZES_KB = {
    aboutMe: 48,
    projects: 164,
    contact: 212,
    skills: 36,
    recycleBin: Math.round(RECYCLE_BIN_TOTAL_BYTES / 1024),
    controlPanel: 388,
    printers: 72,
    windowsExplorer: 204,
    internetExplorer: 1240,
    notepad: 34,
    wordpad: 183,
    calculator: 59,
    run: 12,
    help: 96,
    welcome: 28,
    solitaire: 171,
    minesweeper: 24,
    runCommandsFile: 2,
    resume: 30 // the same as RESUME.DOC in the MS-DOS prompt
};

// Programs that are folders themselves, and what they hold
const APP_FOLDERS = { myComputer: MY_COMPUTER_APP_IDS, appsFolder: APPS_FOLDER_APP_IDS };

// Collects the id of everything inside `entries`, at any depth. A Set, so that a
// program found in several folders is counted once.
function collectIds(entries, found = new Set()) {
    const addApp = (appId) => {
        if (found.has(appId)) return;
        found.add(appId);
        (APP_FOLDERS[appId] || []).forEach(addApp);
    };
    entries.forEach((entry) => {
        if (entry.type === 'folder') collectIds(entry.children, found);
        else addApp(entry.appId || entry.id);
    });
    return found;
}

export function folderSizeKB(entries) {
    return [...collectIds(entries)].reduce((sum, id) => sum + (SIZES_KB[id] || 0), 0);
}

export function folderSizeText(entries) {
    const kb = folderSizeKB(entries);
    return kb >= 1024 ? `${(kb / 1024).toFixed(2)}MB` : `${kb}KB`;
}
