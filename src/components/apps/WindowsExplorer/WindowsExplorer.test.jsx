import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import WindowsExplorer, { EXPLORER_TREE, resolveFolders } from './WindowsExplorer';

describe('WindowsExplorer', () => {
  test('opens the Computer Files folder and goes back up', () => {
    render(<WindowsExplorer onOpenWindow={jest.fn()} />);
    expect(screen.getByText('C:\\Windows\\Users\\Tyler_Portfolio\\Desktop')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Up' })).toBeDisabled();

    fireEvent.doubleClick(screen.getByRole('button', { name: 'Computer Files' }));
    expect(screen.getByText('C:\\Windows\\Users\\Tyler_Portfolio\\Desktop\\Computer Files')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'commands-for-run-program.txt' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Recycle Bin' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Up' }));
    expect(screen.getByRole('button', { name: 'Recycle Bin' })).toBeInTheDocument();
  });

  test('does not list itself', () => {
    render(<WindowsExplorer onOpenWindow={jest.fn()} />);
    expect(screen.queryByRole('button', { name: 'Windows Explorer' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Help' })).toBeInTheDocument();
  });

  test('lists Skills, and opens it', () => {
    const onOpenWindow = jest.fn();
    render(<WindowsExplorer onOpenWindow={onOpenWindow} />);
    const skills = screen.getByRole('button', { name: 'Skills' });
    fireEvent.click(skills);
    expect(skills).toHaveClass('selected');
    fireEvent.doubleClick(skills);
    expect(onOpenWindow).toHaveBeenCalledWith(expect.objectContaining({ id: 'skillsWindow' }));
    expect(skills).not.toHaveClass('selected');
  });

  test('the commands file opens in Notepad', () => {
    const onOpenWindow = jest.fn();
    render(<WindowsExplorer onOpenWindow={onOpenWindow} />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Computer Files' }));
    fireEvent.doubleClick(screen.getByRole('button', { name: 'commands-for-run-program.txt' }));
    expect(onOpenWindow).toHaveBeenCalledWith(expect.objectContaining({ id: 'runCommandsFileWindow' }));
  });

  test('a path that does not exist stays on a real folder', () => {
    expect(resolveFolders(['nope'])).toEqual([EXPLORER_TREE]);
    expect(resolveFolders(['..', '..', 'etc'])).toEqual([EXPLORER_TREE]);
    expect(resolveFolders(['computer-files', 'nope']).map((folder) => folder.id)).toEqual(['desktop', 'computer-files']);
    // An app is not a folder, so it cannot be walked into.
    expect(resolveFolders(['myComputer'])).toEqual([EXPLORER_TREE]);
  });
});
