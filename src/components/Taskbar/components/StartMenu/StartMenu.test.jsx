import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import StartMenu from './StartMenu';

const renderMenu = (props = {}) => {
  const onClose = jest.fn();
  const onOpenWindow = jest.fn();
  const utils = render(<StartMenu isOpen onClose={onClose} onOpenWindow={onOpenWindow} {...props} />);
  return { onClose, onOpenWindow, ...utils };
};

describe('StartMenu', () => {
  test('Find > Files or Folders opens Windows Explorer and closes the menu', () => {
    const { onClose, onOpenWindow } = renderMenu();
    fireEvent.mouseEnter(screen.getByText('Find'));
    fireEvent.click(screen.getByText('Files or Folders...'));
    expect(onOpenWindow).toHaveBeenCalledWith(expect.objectContaining({ id: 'windowsExplorerWindow' }));
    expect(onClose).toHaveBeenCalled();
  });

  test('Find > Computer opens My Computer and closes the menu', () => {
    const { onClose, onOpenWindow } = renderMenu();
    fireEvent.mouseEnter(screen.getByText('Find'));
    fireEvent.click(screen.getByText('Computer...'));
    expect(onOpenWindow).toHaveBeenCalledWith(expect.objectContaining({ id: 'myComputerWindow' }));
    expect(onClose).toHaveBeenCalled();
  });

  test('Settings and Help open real windows instead of a popup', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
    const { onOpenWindow } = renderMenu();

    fireEvent.mouseEnter(screen.getByText('Settings'));
    fireEvent.click(screen.getByText('Control Panel'));
    expect(onOpenWindow).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'controlPanelWindow' }));

    fireEvent.mouseEnter(screen.getByText('Settings'));
    fireEvent.click(screen.getByText('Printers'));
    expect(onOpenWindow).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'printersWindow' }));

    fireEvent.click(screen.getByText('Help'));
    expect(onOpenWindow).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'helpWindow' }));

    expect(alertSpy).not.toHaveBeenCalled();
    alertSpy.mockRestore();
  });

  test('forgets the open submenu trail when it closes', () => {
    const { rerender } = renderMenu();
    fireEvent.mouseEnter(screen.getByText('Programs'));
    fireEvent.mouseEnter(screen.getByText('Games'));
    expect(screen.getByText('Minesweeper (Microsoft Store)')).toBeInTheDocument();

    rerender(<StartMenu isOpen={false} onClose={jest.fn()} onOpenWindow={jest.fn()} />);
    rerender(<StartMenu isOpen onClose={jest.fn()} onOpenWindow={jest.fn()} />);

    expect(screen.getByText('Programs')).toBeInTheDocument();
    expect(screen.queryByText('Notepad')).not.toBeInTheDocument();
    expect(screen.queryByText('Minesweeper (Microsoft Store)')).not.toBeInTheDocument();
  });

  test('works from the keyboard: arrows move, Right and Left go in and out, Enter opens', () => {
    const { onOpenWindow, onClose } = renderMenu({ openedByKeyboard: true });
    const item = (name) => screen.getByRole('menuitem', { name });
    expect(item('Programs')).toHaveFocus();
    fireEvent.keyDown(item('Programs'), { key: 'ArrowUp' });
    expect(item('Shut Down...')).toHaveFocus();
    fireEvent.keyDown(item('Shut Down...'), { key: 'ArrowDown' });
    expect(item('Programs')).toHaveFocus();

    fireEvent.keyDown(item('Programs'), { key: 'ArrowRight' });
    expect(item('Notepad')).toHaveFocus();
    fireEvent.keyDown(item('Notepad'), { key: 'ArrowLeft' });
    expect(item('Programs')).toHaveFocus();
    expect(screen.queryByText('Notepad')).not.toBeInTheDocument();

    fireEvent.keyDown(item('Programs'), { key: 'Enter' });
    fireEvent.keyDown(item('Notepad'), { key: 'Enter' });
    expect(onOpenWindow).toHaveBeenCalledTimes(1);
    expect(onOpenWindow).toHaveBeenCalledWith(expect.objectContaining({ id: 'notepadWindow' }));
    expect(onClose).toHaveBeenCalled();
  });

  test('Esc closes the menu', () => {
    const { onClose } = renderMenu();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('opening the menu with the mouse leaves the focus alone', () => {
    renderMenu();
    expect(screen.getByRole('menuitem', { name: 'Programs' })).not.toHaveFocus();
  });
});
