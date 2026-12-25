import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import App from './App';
import { playSound } from './utils/sounds';

jest.mock('./utils/sounds', () => ({
  SOUNDS: {
    startup: { label: 'Start Windows', src: 'startup' },
    shutdown: { label: 'Exit Windows', src: 'shutdown' }
  },
  playSound: jest.fn(() => true),
  stopSound: jest.fn()
}));

const runTimers = () => act(() => { jest.runOnlyPendingTimers(); });

const openShutDown = () => {
  fireEvent.click(screen.getByRole('button', { name: 'Start' }));
  fireEvent.click(screen.getByText('Shut Down...'));
};

const chooseShutDown = (label) => {
  openShutDown();
  fireEvent.click(screen.getByLabelText(label));
  fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
};

describe('logging on and shutting down', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    playSound.mockClear();
  });

  afterEach(() => {
    runTimers();
    jest.useRealTimers();
  });

  test('a visit starts at the log on box, with no Desktop behind it', () => {
    render(<App />);
    expect(screen.getByRole('dialog', { name: 'Welcome to Windows' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Start' })).not.toBeInTheDocument();
  });

  test('Log In plays the startup sound and then shows the Desktop', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Log In' }));
    expect(playSound).toHaveBeenCalledWith('startup');
    expect(screen.queryByRole('button', { name: 'Start' })).not.toBeInTheDocument();
    runTimers();
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
  });

  test('the X button does not let the visitor in: it says to use Log In', () => {
    render(<App />);
    expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    runTimers();
    expect(screen.getByRole('alertdialog')).toHaveTextContent('Click the Log In button to continue.');
    expect(screen.queryByRole('button', { name: 'Start' })).not.toBeInTheDocument();
    expect(playSound).not.toHaveBeenCalled();

    // Esc and Enter only dismiss the message while it is showing
    fireEvent.keyDown(screen.getByRole('alertdialog'), { key: 'Enter' });
    runTimers();
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Start' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Log In' }));
    runTimers();
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
  });

  test('Enter also lets the visitor in, whatever was typed', () => {
    render(<App />);
    const password = screen.getByLabelText('Password:');
    fireEvent.change(password, { target: { value: '<script>alert(1)</script>' } });
    fireEvent.keyDown(password, { key: 'Enter' });
    runTimers();
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
  });

  test('the password box is not a real password field', () => {
    render(<App />);
    const password = screen.getByLabelText('Password:');
    expect(password).toHaveAttribute('type', 'text');
    expect(password).toHaveAttribute('autocomplete', 'off');
    expect(password).not.toHaveAttribute('name');
  });

  test('Shut Down... opens the box and No closes it', () => {
    render(<App initialPhase="desktop" />);
    openShutDown();
    expect(screen.getByRole('dialog', { name: 'Shut Down Windows' })).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(4);
    fireEvent.click(screen.getByRole('button', { name: 'No' }));
    expect(screen.queryByRole('dialog', { name: 'Shut Down Windows' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
  });

  test('shut down ends on the safe-to-turn-off screen, and a click returns to log on', () => {
    render(<App initialPhase="desktop" />);
    chooseShutDown('Shut down the computer?');
    expect(playSound).toHaveBeenCalledWith('shutdown');
    expect(screen.getByText(/Please wait while your computer/)).toBeInTheDocument();
    runTimers();
    expect(screen.getByText(/It's now safe to turn off/)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/It's now safe to turn off/));
    expect(screen.getByRole('dialog', { name: 'Welcome to Windows' })).toBeInTheDocument();
  });

  test('restart returns to the log on box by itself', () => {
    render(<App initialPhase="desktop" />);
    chooseShutDown('Restart the computer?');
    runTimers();
    expect(screen.getByText('Starting Windows 95...')).toBeInTheDocument();
    runTimers();
    expect(screen.getByRole('dialog', { name: 'Welcome to Windows' })).toBeInTheDocument();
  });

  test('log on as a different user closes every window and returns to log on', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Recycle Bin' }));
    chooseShutDown('Close all programs and log on as a different user?');
    expect(screen.getByRole('dialog', { name: 'Welcome to Windows' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Log In' }));
    runTimers();
    expect(screen.queryByText('13 object(s)')).not.toBeInTheDocument();
  });

  test('MS-DOS mode: unknown text is only echoed, and RESTART returns to Windows', () => {
    render(<App initialPhase="desktop" />);
    chooseShutDown('Restart the computer in MS-DOS mode?');
    runTimers();

    const input = screen.getByLabelText('C:\\>');
    fireEvent.change(input, { target: { value: '<img src=x onerror=alert(1)>' } });
    fireEvent.submit(input.closest('form'));
    expect(screen.getByText('Bad command or file name')).toBeInTheDocument();
    expect(screen.getByText('C:\\><img src=x onerror=alert(1)>')).toBeInTheDocument();
    expect(document.querySelector('.dos-output img')).toBeNull();

    fireEvent.change(input, { target: { value: '  ReStArT ' } });
    fireEvent.submit(input.closest('form'));
    runTimers();
    expect(screen.getByRole('dialog', { name: 'Welcome to Windows' })).toBeInTheDocument();
  });

  test('MS-DOS mode: Esc and the Return to Windows button both get out', () => {
    const { unmount } = render(<App initialPhase="dos" />);
    fireEvent.keyDown(document, { key: 'Escape' });
    runTimers();
    expect(screen.getByRole('dialog', { name: 'Welcome to Windows' })).toBeInTheDocument();
    unmount();

    render(<App initialPhase="dos" />);
    fireEvent.click(screen.getByRole('button', { name: 'Return to Windows' }));
    runTimers();
    expect(screen.getByRole('dialog', { name: 'Welcome to Windows' })).toBeInTheDocument();
  });
});
