// Maps each app id in `apps.js` to the React component shown inside its window.
// Only App.jsx imports this file (see the note at the top of apps.js).

import React from 'react';
import AboutMe from '../components/portfolio_sections/AboutMe';
import Projects from '../components/portfolio_sections/Projects';
import Exchange from '../components/apps/Exchange/Exchange';
import Skills from '../components/portfolio_sections/Skills';
import MyComputer from '../components/apps/MyComputer/MyComputer';
import AppsFolder from '../components/apps/AppsFolder/AppsFolder';
import RecycleBin from '../components/apps/RecycleBin/RecycleBin';
import ControlPanel from '../components/apps/ControlPanel/ControlPanel';
import DisplayProperties from '../components/apps/ControlPanel/DisplayProperties';
import SystemProperties from '../components/apps/ControlPanel/SystemProperties';
import DateTime from '../components/apps/ControlPanel/DateTime';
import Sounds from '../components/apps/ControlPanel/Sounds';
import WordPad from '../components/apps/WordPad/WordPad';
import Welcome from '../components/apps/Welcome/Welcome';
import Printers from '../components/apps/Printers/Printers';
import Notepad from '../components/apps/Notepad/Notepad';
import Calculator from '../components/apps/Calculator/Calculator';
import WindowsExplorer, { OnlineServices } from '../components/apps/WindowsExplorer/WindowsExplorer';
import InternetExplorer from '../components/apps/InternetExplorer/InternetExplorer';
import Run from '../components/apps/Run/Run';
import Help from '../components/apps/Help/Help';
import SolitaireInfo from '../components/apps/SolitaireInfo/SolitaireInfo';
import MinesweeperInfo from '../components/apps/MinesweeperInfo/MinesweeperInfo';
import WindowsMediaViewer from '../components/apps/WindowsMediaViewer/WindowsMediaViewer';
import ErrorMessage from '../components/apps/ErrorMessage/ErrorMessage';
import winverImg from '../assets/icons/winver_win_95.png';
import { APPS, RUN_COMMANDS_FILE_NAME } from './apps';
import { buildRunCommandsText } from './runCommands';

const WinverViewer = () => <WindowsMediaViewer src={winverImg} alt="About Windows 95" />;

const RUN_COMMANDS_TEXT = buildRunCommandsText();
const RunCommandsFile = () => (
    <Notepad initialText={RUN_COMMANDS_TEXT} fileName={RUN_COMMANDS_FILE_NAME} readOnly />
);

const TaskFailedError = ({ onCloseWindow }) => (
    <ErrorMessage icon={APPS.taskFailedError.icon} buttonText="Okay" onCloseWindow={onCloseWindow}>
        Task Failed Successfully
    </ErrorMessage>
);

const AccessDeniedError = ({ onCloseWindow }) => (
    <ErrorMessage icon={APPS.accessDeniedError.icon} onCloseWindow={onCloseWindow}>
        You are logged on as a standard user. You must be logged on as an administrator to view this folder location&apos;s content.
    </ErrorMessage>
);

export const APP_COMPONENTS = {
    aboutMe: AboutMe,
    projects: Projects,
    // Contact Me opens inside a Microsoft Exchange style frame
    contact: Exchange,
    skills: Skills,
    myComputer: MyComputer,
    appsFolder: AppsFolder,
    recycleBin: RecycleBin,
    controlPanel: ControlPanel,
    printers: Printers,
    notepad: Notepad,
    wordpad: WordPad,
    calculator: Calculator,
    windowsExplorer: WindowsExplorer,
    internetExplorer: InternetExplorer,
    run: Run,
    help: Help,
    welcome: Welcome,
    solitaire: SolitaireInfo,
    minesweeper: MinesweeperInfo,
    winver: WinverViewer,
    runCommandsFile: RunCommandsFile,
    displayProperties: DisplayProperties,
    systemProperties: SystemProperties,
    dateTime: DateTime,
    sounds: Sounds,
    onlineServices: OnlineServices,
    taskFailedError: TaskFailedError,
    accessDeniedError: AccessDeniedError
};

// The component for an app id, or undefined for an id that is not in the list.
export function getAppComponent(appId) {
    return Object.prototype.hasOwnProperty.call(APP_COMPONENTS, appId)
        ? APP_COMPONENTS[appId]
        : undefined;
}
