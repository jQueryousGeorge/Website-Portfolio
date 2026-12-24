// The single list of every program ("app") on the site: its window id, title,
// icon and size. The Desktop, Start menu, Taskbar, Run box, Windows Explorer
// and My Computer all open windows from this list, so a program is defined once.
//
// This file holds descriptions only. The React component for each app lives in
// `appComponents.js`, which only App.jsx imports. Keeping the two apart lets any
// component import this file without creating a circular import.

import myComputerIcon from '../assets/icons/my_computer.ico';
import recycleBinIcon from '../assets/icons/recycle_bin_with_paper.ico';
import folderIcon from '../assets/icons/folder.ico';
import aboutMeIcon from '../assets/icons/about_me_icon.ico';
import projectsIcon from '../assets/icons/user_with_computer.ico';
import contactIcon from '../assets/icons/mailbox_with_phone.ico';
import notepadIcon from '../assets/icons/notepad.ico';
import calculatorIcon from '../assets/icons/calculator.ico';
import windowsExplorerIcon from '../assets/icons/windows_explorer.ico';
import ieIcon from '../assets/icons/internet_explorer.ico';
import runIcon from '../assets/icons/run.ico';
import solitaireIcon from '../assets/icons/solitaire.ico';
import minesweeperIcon from '../assets/icons/minesweeper.ico';
import wmvIcon from '../assets/icons/windows_media_viewer.ico';
import textDocumentIcon from '../assets/icons/text_document.ico';
import controlPanelIcon from '../assets/icons/control_panel.svg';
import printersIcon from '../assets/icons/printers.webp';
import helpTopicsIcon from '../assets/icons/help_topics.png';
import displayIcon from '../assets/icons/display.svg';
import dateTimeIcon from '../assets/icons/date_time.svg';

export const RUN_COMMANDS_FILE_NAME = 'commands-for-run-program.txt';

export const APPS = {
    // Portfolio sections
    aboutMe: { windowId: 'aboutMeWindow', title: 'About Me', icon: aboutMeIcon, width: 500, height: 400, defaultPosition: { x: 150, y: 100 } },
    projects: { windowId: 'projectsWindow', title: 'Projects', icon: projectsIcon, width: 600, height: 500, defaultPosition: { x: 200, y: 150 } },
    contact: { windowId: 'contactWindow', title: 'Contact Me', icon: contactIcon, width: 500, height: 400, defaultPosition: { x: 250, y: 200 } },
    skills: { windowId: 'skillsWindow', title: 'Skills', icon: null, glyph: '🛠️', width: 520, height: 420, defaultPosition: { x: 260, y: 120 } },

    // Folders
    myComputer: { windowId: 'myComputerWindow', title: 'My Computer', icon: myComputerIcon, width: 560, height: 420, defaultPosition: { x: 100, y: 100 } },
    appsFolder: { windowId: 'appsFolderWindow', title: 'Apps', icon: folderIcon, width: 500, height: 400, defaultPosition: { x: 200, y: 120 } },
    recycleBin: { windowId: 'recycleBinWindow', title: 'Recycle Bin', icon: recycleBinIcon, width: 700, height: 380, defaultPosition: { x: 140, y: 140 } },
    controlPanel: { windowId: 'controlPanelWindow', title: 'Control Panel', icon: controlPanelIcon, width: 480, height: 340, defaultPosition: { x: 160, y: 110 } },
    printers: { windowId: 'printersWindow', title: 'Printers', icon: printersIcon, width: 400, height: 280, defaultPosition: { x: 220, y: 160 } },

    // Programs
    notepad: { windowId: 'notepadWindow', title: 'Notepad', icon: notepadIcon, width: 600, height: 450, defaultPosition: { x: 100, y: 180 } },
    calculator: { windowId: 'calculatorWindow', title: 'Calculator', icon: calculatorIcon, width: 320, height: 380, defaultPosition: { x: 120, y: 120 } },
    windowsExplorer: { windowId: 'windowsExplorerWindow', title: 'Windows Explorer', icon: windowsExplorerIcon, width: 680, height: 480, defaultPosition: { x: 200, y: 120 } },
    internetExplorer: { windowId: 'internetExplorerWindow', title: 'Internet Explorer', icon: ieIcon, width: 800, height: 600, defaultPosition: { x: 100, y: 100 } },
    run: { windowId: 'runDialogWindow', title: 'Run', icon: runIcon, width: 420, height: 160, defaultPosition: { x: 100, y: 100 } },
    help: { windowId: 'helpWindow', title: 'Help Topics: Windows 95 Portfolio', shortTitle: 'Help', icon: helpTopicsIcon, width: 600, height: 400, defaultPosition: { x: 140, y: 90 } },
    solitaire: { windowId: 'solitaireInfoWindow', title: "Solitaire '95", icon: solitaireIcon, width: 420, height: 260, defaultPosition: { x: 160, y: 140 } },
    minesweeper: { windowId: 'minesweeperInfoWindow', title: 'Minesweeper', icon: minesweeperIcon, width: 420, height: 260, defaultPosition: { x: 180, y: 160 } },

    // Windows opened by other programs
    winver: { windowId: 'wmvWinverWindow', title: 'Windows Media Viewer', icon: wmvIcon, width: 380, height: 340, defaultPosition: { x: 180, y: 120 } },
    runCommandsFile: { windowId: 'runCommandsFileWindow', title: `${RUN_COMMANDS_FILE_NAME} - Notepad`, shortTitle: RUN_COMMANDS_FILE_NAME, icon: textDocumentIcon, width: 560, height: 440, defaultPosition: { x: 140, y: 100 } },
    displayProperties: { windowId: 'displayPropertiesWindow', title: 'Display Properties', shortTitle: 'Display', icon: displayIcon, width: 360, height: 400, defaultPosition: { x: 240, y: 100 } },
    systemProperties: { windowId: 'systemPropertiesWindow', title: 'System Properties', shortTitle: 'System', icon: myComputerIcon, width: 400, height: 340, defaultPosition: { x: 260, y: 120 } },
    dateTime: { windowId: 'dateTimeWindow', title: 'Date/Time Properties', shortTitle: 'Date/Time', icon: dateTimeIcon, width: 300, height: 360, defaultPosition: { x: 280, y: 110 } }
};

// Icons on the Desktop, top to bottom.
export const DESKTOP_APP_IDS = ['myComputer', 'recycleBin', 'appsFolder', 'windowsExplorer', 'aboutMe', 'projects', 'contact'];

// What the Apps folder holds.
export const APPS_FOLDER_APP_IDS = ['calculator', 'notepad', 'windowsExplorer', 'internetExplorer'];

// My Computer is the "master" folder: every program on the site.
export const MY_COMPUTER_APP_IDS = [
    'aboutMe', 'projects', 'contact', 'skills',
    'appsFolder', 'controlPanel', 'printers', 'recycleBin',
    'windowsExplorer', 'internetExplorer', 'notepad', 'calculator',
    'run', 'help', 'solitaire', 'minesweeper'
];

// The label shown under an app's icon in a folder.
export function appLabel(appId) {
    const app = APPS[appId];
    if (!app) return '';
    return app.shortTitle || app.title;
}

// Builds the object that `onOpenWindow` expects for one app. Returns null for
// an id that is not in the list, so callers can never open an unknown window.
export function appWindow(appId) {
    if (!Object.prototype.hasOwnProperty.call(APPS, appId)) return null;
    const app = APPS[appId];
    return {
        id: app.windowId,
        appId,
        title: app.title,
        icon: app.icon,
        contentType: 'component',
        defaultPosition: app.defaultPosition,
        width: app.width,
        height: app.height
    };
}
