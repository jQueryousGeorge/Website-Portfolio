import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Run from './Run';

const renderRun = () => {
  const onOpenWindow = jest.fn();
  const onCloseWindow = jest.fn();
  render(<Run onOpenWindow={onOpenWindow} onCloseWindow={onCloseWindow} />);
  return { onOpenWindow, onCloseWindow, input: screen.getByLabelText('Open:') };
};

const run = (input, text) => {
  fireEvent.change(input, { target: { value: text } });
  fireEvent.keyDown(input, { key: 'Enter' });
};

describe('Run', () => {
  test('control opens the Control Panel and closes the Run box', () => {
    const { onOpenWindow, onCloseWindow, input } = renderRun();
    run(input, 'control');
    expect(onOpenWindow).toHaveBeenCalledWith(expect.objectContaining({ id: 'controlPanelWindow' }));
    expect(onCloseWindow).toHaveBeenCalled();
  });

  test('notepad.exe still works', () => {
    const { onOpenWindow, input } = renderRun();
    run(input, 'Notepad.exe');
    expect(onOpenWindow).toHaveBeenCalledWith(expect.objectContaining({ id: 'notepadWindow' }));
  });

  test('resume opens the resume PDF in a new tab without access to this page', () => {
    const openSpy = jest.spyOn(window, 'open').mockImplementation(() => null);
    const { onOpenWindow, input } = renderRun();
    run(input, 'resume');
    expect(openSpy).toHaveBeenCalledWith('/assets/Tyler-Skidmore-Resume.pdf', '_blank', 'noopener,noreferrer');
    expect(onOpenWindow).not.toHaveBeenCalled();
    openSpy.mockRestore();
  });

  test('an unknown command opens nothing and shows the error as plain text', () => {
    const { onOpenWindow, onCloseWindow, input } = renderRun();
    run(input, '<img src=x onerror=alert(1)>');
    expect(onOpenWindow).not.toHaveBeenCalled();
    expect(onCloseWindow).not.toHaveBeenCalled();
    const dialog = screen.getByRole('alertdialog');
    expect(dialog).toHaveTextContent("Windows cannot find '<img src=x onerror=alert(1)>'");
    expect(dialog).toHaveTextContent('commands-for-run-program.txt');
    // The typed text is shown as text: it never becomes an element.
    expect(dialog.querySelector('img[src="x"]')).toBeNull();
  });

  test('the error box can open the commands file', () => {
    const { onOpenWindow, input } = renderRun();
    run(input, 'nope');
    fireEvent.click(screen.getByRole('button', { name: 'Show commands' }));
    expect(onOpenWindow).toHaveBeenCalledWith(expect.objectContaining({ id: 'runCommandsFileWindow' }));
  });
});
