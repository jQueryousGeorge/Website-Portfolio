// Everything the Run box can open. This is an allowlist: the Run box looks the
// typed text up in this list and nothing else. Typed text is never executed,
// evaluated or turned into a URL.
//
// The text of commands-for-run-program.txt is built from this same list (see
// buildRunCommandsText below), so the file always matches what Run accepts.

import { APPS, RUN_COMMANDS_FILE_NAME } from './apps';
import { PROFILE_LINKS } from './profile';

// Longest input the Run box will look at.
export const MAX_COMMAND_LENGTH = 60;

const ALL_RUN_COMMANDS = [
    { command: 'winver', appId: 'winver', description: 'About Windows 95' },
    { command: 'control', appId: 'controlPanel', description: 'Control Panel' },
    { command: 'notepad', appId: 'notepad', description: 'Notepad' },
    { command: 'wordpad', aliases: ['write'], appId: 'wordpad', description: 'WordPad' },
    { command: 'calc', appId: 'calculator', description: 'Calculator' },
    { command: 'explorer', appId: 'windowsExplorer', description: 'Windows Explorer' },
    { command: 'iexplore', appId: 'internetExplorer', description: 'Internet Explorer' },
    { command: 'help', aliases: ['winhelp'], appId: 'help', description: 'Help Topics' },
    { command: 'welcome', appId: 'welcome', description: 'Welcome' },
    { command: 'sounds', appId: 'sounds', description: 'Sounds' },
    { command: 'resume', action: 'resume', description: "Tyler's resume (opens the PDF in a new tab)" },
    { command: 'about', appId: 'aboutMe', description: 'About Me' },
    { command: 'projects', appId: 'projects', description: 'Projects' },
    { command: 'contact', aliases: ['mail', 'exchange'], appId: 'contact', description: 'Contact Me' },
    { command: 'skills', appId: 'skills', description: 'Skills' },
    { command: 'sol', appId: 'solitaire', description: "Solitaire '95" },
    { command: 'winmine', appId: 'minesweeper', description: 'Minesweeper' },
    { command: 'mycomputer', appId: 'myComputer', description: 'My Computer' },
    { command: 'printers', appId: 'printers', description: 'Printers' },
    { command: 'recycle', appId: 'recycleBin', description: 'Recycle Bin' },
    { command: 'apps', appId: 'appsFolder', description: 'Apps folder' },
    { command: 'commands', appId: 'runCommandsFile', description: 'This list' }
];

// The resume command only exists once a resume PDF is set in profile.js.
export const RUN_COMMANDS = ALL_RUN_COMMANDS.filter(
    (entry) => entry.action !== 'resume' || Boolean(PROFILE_LINKS.resume)
);

// "Notepad.EXE " -> "notepad". Only letters and digits survive.
export function normalizeCommand(input) {
    if (typeof input !== 'string') return '';
    return input
        .slice(0, MAX_COMMAND_LENGTH)
        .trim()
        .toLowerCase()
        .replace(/\.exe$/, '')
        .replace(/[^a-z0-9]/g, '');
}

function toResult(entry) {
    return entry.action
        ? { type: 'action', action: entry.action }
        : { type: 'app', appId: entry.appId };
}

function buildLookup() {
    const lookup = new Map();
    const add = (key, result) => {
        const normalized = normalizeCommand(key);
        if (normalized && !lookup.has(normalized)) lookup.set(normalized, result);
    };

    // The listed commands come first so they always win.
    RUN_COMMANDS.forEach((entry) => {
        add(entry.command, toResult(entry));
        (entry.aliases || []).forEach((alias) => add(alias, toResult(entry)));
    });

    // A program's own name also works (e.g. "Internet Explorer.exe"). Error
    // messages are left out: only the thing that failed can show one.
    Object.keys(APPS).forEach((appId) => {
        const app = APPS[appId];
        if (app.closeOnly) return;
        const result = { type: 'app', appId };
        add(app.title, result);
        add(app.shortTitle, result);
        add(appId, result);
    });

    return lookup;
}

const LOOKUP = buildLookup();

// Returns { type: 'app', appId } or { type: 'action', action } for a known
// command, and null for anything else.
export function resolveRunCommand(input) {
    return LOOKUP.get(normalizeCommand(input)) || null;
}

// The contents of commands-for-run-program.txt.
export function buildRunCommandsText() {
    const width = Math.max(...RUN_COMMANDS.map((entry) => entry.command.length)) + 4;
    const rows = RUN_COMMANDS.map((entry) => `${entry.command.padEnd(width)}${entry.description}`);

    return [
        RUN_COMMANDS_FILE_NAME,
        '='.repeat(RUN_COMMANDS_FILE_NAME.length),
        '',
        'Open the Run box (Start > Run...), type a command and press Enter.',
        '',
        `${'COMMAND'.padEnd(width)}OPENS`,
        `${'-------'.padEnd(width)}-----`,
        ...rows,
        '',
        'Tips',
        '----',
        '- ".exe" is optional: notepad and notepad.exe both work.',
        '- Capital letters do not matter.',
        "- A program's full name works too, for example: internet explorer",
        ''
    ].join('\n');
}
