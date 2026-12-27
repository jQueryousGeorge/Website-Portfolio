import { APPS, APPS_FOLDER_APP_IDS, DESKTOP_APP_IDS, MY_COMPUTER_APP_IDS, appWindow } from './apps';
import { APP_COMPONENTS, getAppComponent } from './appComponents';
import { MAX_COMMAND_LENGTH, RUN_COMMANDS, buildRunCommandsText, resolveRunCommand } from './runCommands';

describe('app list', () => {
  test('every app has a component, and every component has an app', () => {
    expect(Object.keys(APP_COMPONENTS).sort()).toEqual(Object.keys(APPS).sort());
    Object.keys(APPS).forEach((appId) => {
      expect(getAppComponent(appId)).toBeDefined();
    });
  });

  test('window ids are unique', () => {
    const windowIds = Object.values(APPS).map((app) => app.windowId);
    expect(new Set(windowIds).size).toBe(windowIds.length);
  });

  test('the Desktop, Apps folder and My Computer only list real apps', () => {
    [...DESKTOP_APP_IDS, ...APPS_FOLDER_APP_IDS, ...MY_COMPUTER_APP_IDS].forEach((appId) => {
      expect(APPS[appId]).toBeDefined();
    });
  });

  test('an unknown app id opens nothing', () => {
    expect(appWindow('nope')).toBeNull();
    expect(appWindow('constructor')).toBeNull();
    expect(appWindow('__proto__')).toBeNull();
    expect(getAppComponent('constructor')).toBeUndefined();
  });
});

describe('Run commands', () => {
  test('control opens the Control Panel', () => {
    expect(resolveRunCommand('control')).toEqual({ type: 'app', appId: 'controlPanel' });
  });

  test('.exe, capitals and spaces are optional', () => {
    expect(resolveRunCommand('  Notepad.EXE ')).toEqual({ type: 'app', appId: 'notepad' });
    expect(resolveRunCommand('calc')).toEqual({ type: 'app', appId: 'calculator' });
    expect(resolveRunCommand('Internet Explorer.exe')).toEqual({ type: 'app', appId: 'internetExplorer' });
    expect(resolveRunCommand('Contact Me.exe')).toEqual({ type: 'app', appId: 'contact' });
  });

  test('winver and resume are known commands', () => {
    expect(resolveRunCommand('winver')).toEqual({ type: 'app', appId: 'winver' });
    expect(resolveRunCommand('resume')).toEqual({ type: 'action', action: 'resume' });
  });

  test('every listed command resolves to a real app or the resume action', () => {
    RUN_COMMANDS.forEach((entry) => {
      const result = resolveRunCommand(entry.command);
      expect(result).not.toBeNull();
      if (result.type === 'app') {
        expect(APPS[result.appId]).toBeDefined();
      } else {
        expect(result.action).toBe('resume');
      }
    });
  });

  test('anything not on the list is rejected', () => {
    [
      '',
      '   ',
      'format c:',
      'cmd',
      '<script>alert(1)</script>',
      '../../etc/passwd',
      'C:\\Windows\\System32\\cmd.exe',
      'javascript:alert(1)',
      'https://example.com',
      '__proto__',
      'constructor',
      'toString',
      'error',
      'Task Failed',
      'taskFailedError',
      'Access Denied',
      null,
      undefined,
      42,
      {}
    ].forEach((input) => {
      expect(resolveRunCommand(input)).toBeNull();
    });
  });

  test('only the first part of a very long input is looked at', () => {
    expect(resolveRunCommand('x'.repeat(MAX_COMMAND_LENGTH * 100))).toBeNull();
  });

  test('the commands file lists every command', () => {
    const text = buildRunCommandsText();
    RUN_COMMANDS.forEach((entry) => {
      expect(text).toContain(entry.command);
      expect(text).toContain(entry.description);
    });
  });
});
