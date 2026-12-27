// The single list of every program ("app") on the site: its window id, title,
// icon and size. The Desktop, Start menu, Taskbar, Run box, Windows Explorer
// and My Computer all open windows from this list, so a program is defined once.
//
// This file holds descriptions only. The React component for each app lives in
// `appComponents.js`, which only App.jsx imports. Keeping the two apart lets any
// component import this file without creating a circular import.

import myComputerIcon from '../assets/icons/my_computer.ico';
import recycleBinIcon from '../assets/icons/recycle_bin_with_paper.ico';
import applicationsIcon from '../assets/icons/win95/applications.png';
import applicationsIcon16 from '../assets/icons/win95/applications_16.png';
import skillsIcon from '../assets/icons/skills_briefcase.ico';
import aboutMeIcon from '../assets/icons/about_me.ico';
import projectsIcon from '../assets/icons/win95/projects_binder.png';
import contactIcon from '../assets/icons/mailbox_with_phone.ico';
import notepadIcon from '../assets/icons/notepad.ico';
import calculatorIcon from '../assets/icons/calculator.ico';
import windowsExplorerIcon from '../assets/icons/windows_explorer.ico';
import ieIcon from '../assets/icons/internet_explorer.ico';
import runIcon from '../assets/icons/run.ico';
import solitaireIcon from '../assets/icons/solitaire.ico';
import minesweeperIcon from '../assets/icons/minesweeper.ico';
import wmvIcon from '../assets/icons/windows_media_viewer.ico';
import printersIcon from '../assets/icons/printers.webp';
import helpIcon from '../assets/icons/help_question_mark.ico';
import helpIcon16 from '../assets/icons/win95/help_question_mark_16.png';
import controlPanelIcon from '../assets/icons/win95/control_panel.png';
import controlPanelIcon16 from '../assets/icons/win95/control_panel_16.png';
import displayIcon from '../assets/icons/win95/display.png';
import displayIcon16 from '../assets/icons/win95/display_16.png';
import dateTimeIcon from '../assets/icons/win95/date_time.png';
import dateTimeIcon16 from '../assets/icons/win95/date_time_16.png';
import scriptFileIcon from '../assets/icons/win95/script_file.png';
import recycleBinIcon16 from '../assets/icons/win95/recycle_bin_16.png';
import notepadIcon16 from '../assets/icons/win95/notepad_16.png';
import wordpadIcon from '../assets/icons/win95/wordpad.png';
import wordpadDocumentIcon from '../assets/icons/win95/wordpad_document.png';
import soundsIcon from '../assets/icons/win95/sounds.png';
import soundsIcon16 from '../assets/icons/win95/sounds_16.png';
import exchangeIcon16 from '../assets/icons/win95/exchange_16.png';
import onlineServicesIcon from '../assets/icons/explorer/inetcpl_1319.ico';
import onlineServicesIcon16 from '../assets/icons/explorer/online_services_16.png';
import exclamationIcon from '../assets/icons/explorer/exclamation.ico';
import errorIcon from '../assets/icons/explorer/user_4.ico';
import errorIcon16 from '../assets/icons/explorer/error_16.png';
import welcomeIcon from '../assets/icons/win95/bulb.png';

// Exported so Windows Explorer can show the same icon for the commands file.
export const RUN_COMMANDS_FILE_ICON = scriptFileIcon;

export const RUN_COMMANDS_FILE_NAME = 'commands-for-run-program.txt';

// The folder Windows Explorer opens in.
export const EXPLORER_ROOT_PATH = 'C:\\Windows\\Users\\Tyler_Portfolio\\Desktop';

// Fields: `icon` is the 32px icon used on the Desktop and in folders. `smallIcon`
// is an optional 16px version for the window's title bar and Taskbar button.
// `noTitleIcon` marks dialog boxes, which have no title-bar icon in Windows 95.
// `fixedSize` marks windows that always keep their width and height: they cannot be
// maximized or resized, and they do not fill the screen on a phone.
// `closeOnly` marks message boxes, which have no Minimize or Maximize button.
export const APPS = {
    // Portfolio sections
    aboutMe: { windowId: 'aboutMeWindow', title: 'About Me', icon: aboutMeIcon, width: 500, height: 400, defaultPosition: { x: 150, y: 100 } },
    projects: { windowId: 'projectsWindow', title: 'Projects', icon: projectsIcon, width: 600, height: 500, defaultPosition: { x: 200, y: 150 } },
    contact: { windowId: 'contactWindow', title: 'Inbox - Microsoft Exchange', shortTitle: 'Contact Me', icon: contactIcon, smallIcon: exchangeIcon16, width: 680, height: 500, defaultPosition: { x: 180, y: 60 } },
    skills: { windowId: 'skillsWindow', title: 'Skills', icon: skillsIcon, width: 520, height: 420, defaultPosition: { x: 260, y: 120 } },

    // Folders
    myComputer: { windowId: 'myComputerWindow', title: 'My Computer', icon: myComputerIcon, width: 560, height: 420, defaultPosition: { x: 100, y: 100 } },
    appsFolder: { windowId: 'appsFolderWindow', title: 'Apps', icon: applicationsIcon, smallIcon: applicationsIcon16, width: 500, height: 400, defaultPosition: { x: 200, y: 120 } },
    recycleBin: { windowId: 'recycleBinWindow', title: 'Recycle Bin', icon: recycleBinIcon, smallIcon: recycleBinIcon16, width: 740, height: 380, defaultPosition: { x: 140, y: 140 } },
    controlPanel: { windowId: 'controlPanelWindow', title: 'Control Panel', icon: controlPanelIcon, smallIcon: controlPanelIcon16, width: 480, height: 360, defaultPosition: { x: 160, y: 110 } },
    printers: { windowId: 'printersWindow', title: 'Printers', icon: printersIcon, width: 400, height: 280, defaultPosition: { x: 220, y: 160 } },

    // Programs
    notepad: { windowId: 'notepadWindow', title: 'Untitled - Notepad', shortTitle: 'Notepad', icon: notepadIcon, smallIcon: notepadIcon16, width: 600, height: 450, defaultPosition: { x: 100, y: 180 } },
    wordpad: { windowId: 'wordpadWindow', title: 'Document - WordPad', shortTitle: 'WordPad', icon: wordpadIcon, smallIcon: wordpadDocumentIcon, width: 640, height: 460, defaultPosition: { x: 130, y: 70 } },
    calculator: { windowId: 'calculatorWindow', title: 'Calculator', icon: calculatorIcon, fixedSize: true, width: 320, height: 336, defaultPosition: { x: 120, y: 120 } },
    windowsExplorer: { windowId: 'windowsExplorerWindow', title: `Exploring - ${EXPLORER_ROOT_PATH}`, shortTitle: 'Windows Explorer', icon: windowsExplorerIcon, width: 680, height: 480, defaultPosition: { x: 200, y: 120 } },
    internetExplorer: { windowId: 'internetExplorerWindow', title: 'Internet Explorer', icon: ieIcon, width: 800, height: 600, defaultPosition: { x: 100, y: 100 } },
    run: { windowId: 'runDialogWindow', title: 'Run', icon: runIcon, noTitleIcon: true, fixedSize: true, width: 420, height: 185, defaultPosition: { x: 100, y: 100 } },
    help: { windowId: 'helpWindow', title: 'Help Topics: Windows 95 Portfolio', shortTitle: 'Help', icon: helpIcon, smallIcon: helpIcon16, noTitleIcon: true, width: 640, height: 460, defaultPosition: { x: 140, y: 90 } },
    welcome: { windowId: 'welcomeWindow', title: 'Welcome', icon: welcomeIcon, noTitleIcon: true, width: 520, height: 400, defaultPosition: { x: 120, y: 60 } },
    solitaire: { windowId: 'solitaireInfoWindow', title: "Solitaire '95", icon: solitaireIcon, width: 420, height: 260, defaultPosition: { x: 160, y: 140 } },
    minesweeper: { windowId: 'minesweeperInfoWindow', title: 'Minesweeper', icon: minesweeperIcon, width: 420, height: 260, defaultPosition: { x: 180, y: 160 } },

    // Windows opened by other programs
    winver: { windowId: 'wmvWinverWindow', title: 'Windows Media Viewer', icon: wmvIcon, width: 380, height: 340, defaultPosition: { x: 180, y: 120 } },
    runCommandsFile: { windowId: 'runCommandsFileWindow', title: `${RUN_COMMANDS_FILE_NAME} - Notepad`, shortTitle: RUN_COMMANDS_FILE_NAME, icon: scriptFileIcon, smallIcon: notepadIcon16, width: 560, height: 440, defaultPosition: { x: 140, y: 100 } },
    displayProperties: { windowId: 'displayPropertiesWindow', title: 'Display Properties', shortTitle: 'Display', icon: displayIcon, smallIcon: displayIcon16, noTitleIcon: true, width: 370, height: 520, defaultPosition: { x: 240, y: 100 } },
    systemProperties: { windowId: 'systemPropertiesWindow', title: 'System Properties', shortTitle: 'System', icon: myComputerIcon, noTitleIcon: true, width: 420, height: 400, defaultPosition: { x: 260, y: 120 } },
    dateTime: { windowId: 'dateTimeWindow', title: 'Date/Time Properties', shortTitle: 'Date/Time', icon: dateTimeIcon, smallIcon: dateTimeIcon16, noTitleIcon: true, width: 300, height: 360, defaultPosition: { x: 280, y: 110 } },
    sounds: { windowId: 'soundsWindow', title: 'Sounds Properties', shortTitle: 'Sounds', icon: soundsIcon, smallIcon: soundsIcon16, noTitleIcon: true, width: 360, height: 300, defaultPosition: { x: 230, y: 130 } },
    onlineServices: { windowId: 'onlineServicesWindow', title: 'Exploring - Online Services', shortTitle: 'Online Services', icon: onlineServicesIcon, smallIcon: onlineServicesIcon16, width: 640, height: 400, defaultPosition: { x: 240, y: 160 } },

    // Error messages (their text is in appComponents.js)
    taskFailedError: { windowId: 'taskFailedErrorWindow', title: 'Error', shortTitle: 'Task Failed', icon: exclamationIcon, smallIcon: errorIcon16, fixedSize: true, closeOnly: true, width: 320, height: 150, defaultPosition: { x: 380, y: 270 } },
    accessDeniedError: { windowId: 'accessDeniedErrorWindow', title: 'Error', shortTitle: 'Access Denied', icon: errorIcon, smallIcon: errorIcon16, fixedSize: true, closeOnly: true, width: 340, height: 180, defaultPosition: { x: 370, y: 250 } }
};

// Icons on the Desktop, top to bottom.
export const DESKTOP_APP_IDS = ['myComputer', 'recycleBin', 'appsFolder', 'windowsExplorer', 'aboutMe', 'projects', 'contact', 'welcome', 'help'];

// What the Apps folder holds.
export const APPS_FOLDER_APP_IDS = ['calculator', 'notepad', 'wordpad', 'windowsExplorer', 'internetExplorer', 'welcome'];

// My Computer is the "master" folder: every program on the site.
export const MY_COMPUTER_APP_IDS = [
    'aboutMe', 'projects', 'contact', 'skills',
    'appsFolder', 'controlPanel', 'printers', 'recycleBin',
    'windowsExplorer', 'internetExplorer', 'notepad', 'wordpad', 'calculator',
    'run', 'help', 'welcome', 'solitaire', 'minesweeper'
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
        smallIcon: app.smallIcon,
        noTitleIcon: Boolean(app.noTitleIcon),
        fixedSize: Boolean(app.fixedSize),
        closeOnly: Boolean(app.closeOnly),
        contentType: 'component',
        defaultPosition: app.defaultPosition,
        width: app.width,
        height: app.height
    };
}
