import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import WindowsExplorer, { EXPLORER_TREE, OnlineServices, resolveFolders } from './WindowsExplorer';
import { SIZES_KB, folderSizeKB } from './fileSizes';

const DESKTOP_TITLE = 'Exploring - C:\\Windows\\Users\\Tyler_Portfolio\\Desktop';
const contents = () => within(document.querySelector('.folder-view'));
const tree = () => within(screen.getByRole('navigation', { name: 'All Folders' }));

describe('WindowsExplorer', () => {
  test('Resume.doc opens the resume PDF in a new tab', () => {
    const open = jest.spyOn(window, 'open').mockImplementation(() => null);
    render(<WindowsExplorer onOpenWindow={jest.fn()} />);
    fireEvent.doubleClick(contents().getByRole('button', { name: 'Resume.doc' }));
    expect(open).toHaveBeenCalledWith('/assets/Tyler-Skidmore-Resume.pdf', '_blank', 'noopener,noreferrer');
    open.mockRestore();
  });

  test('the status bar adds up everything in the folder, counting each program once', () => {
    render(<WindowsExplorer onOpenWindow={jest.fn()} />);
    const totalKB = Object.values(SIZES_KB).reduce((sum, kb) => sum + kb, 0);
    expect(folderSizeKB(EXPLORER_TREE.children)).toBe(totalKB);
    expect(screen.getByText(`${(totalKB / 1024).toFixed(2)}MB (Disk free space: 1.91GB)`)).toBeInTheDocument();
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Computer Files' }));
    expect(screen.getByText('2KB (Disk free space: 1.91GB)')).toBeInTheDocument();
  });

  test('opens the Computer Files folder and goes back up', () => {
    const onTitleChange = jest.fn();
    render(<WindowsExplorer onOpenWindow={jest.fn()} onTitleChange={onTitleChange} />);
    expect(onTitleChange).toHaveBeenLastCalledWith(DESKTOP_TITLE);
    expect(screen.getByRole('button', { name: 'Up One Level' })).toBeDisabled();

    fireEvent.doubleClick(screen.getByRole('button', { name: 'Computer Files' }));
    expect(onTitleChange).toHaveBeenLastCalledWith(`${DESKTOP_TITLE}\\Computer Files`);
    expect(screen.getByText("Contents of 'Computer Files'")).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'commands-for-run-program.txt' })).toBeInTheDocument();
    expect(contents().queryByRole('button', { name: 'Recycle Bin' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Up One Level' }));
    expect(contents().getByRole('button', { name: 'Recycle Bin' })).toBeInTheDocument();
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

  test('Delete works only while an icon is picked, and only shows an error', () => {
    const onOpenWindow = jest.fn();
    render(<><WindowsExplorer onOpenWindow={onOpenWindow} /><p>outside</p></>);
    const deleteButton = screen.getByRole('button', { name: 'Delete' });
    expect(deleteButton).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Skills' }));
    expect(deleteButton).toBeEnabled();
    fireEvent.mouseDown(deleteButton);
    fireEvent.click(deleteButton);
    expect(onOpenWindow).toHaveBeenCalledWith(expect.objectContaining({ id: 'taskFailedErrorWindow', title: 'Error' }));
    expect(screen.getByRole('button', { name: 'Skills' })).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByText('outside'));
    expect(deleteButton).toBeDisabled();
  });

  test('every other toolbar button is greyed out', () => {
    render(<WindowsExplorer onOpenWindow={jest.fn()} />);
    ['Map Network Drive', 'Disconnect Network Drive', 'Cut', 'Copy', 'Paste', 'Undo', 'Properties', 'Large Icons', 'Small Icons', 'List', 'Details'].forEach((name) => {
      expect(screen.getByRole('button', { name })).toBeDisabled();
    });
  });

  test('the drive list opens My Computer, the Recycle Bin or the Desktop folder', () => {
    const onOpenWindow = jest.fn();
    render(<WindowsExplorer onOpenWindow={onOpenWindow} />);
    const choose = (name) => {
      fireEvent.click(screen.getByRole('button', { name: 'Drive: (C:)' }));
      expect(screen.getAllByRole('menuitem')).toHaveLength(3);
      fireEvent.click(screen.getByRole('menuitem', { name }));
      expect(screen.queryByRole('menuitem')).not.toBeInTheDocument();
    };
    choose('My Computer');
    expect(onOpenWindow).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'myComputerWindow' }));
    choose('Recycle Bin');
    expect(onOpenWindow).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'recycleBinWindow' }));
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Computer Files' }));
    choose('(C:)');
    expect(screen.getByText("Contents of 'Desktop'")).toBeInTheDocument();
  });

  test('the All Folders tree leads to the right places', () => {
    const onOpenWindow = jest.fn();
    render(<WindowsExplorer onOpenWindow={onOpenWindow} />);
    fireEvent.click(tree().getByRole('button', { name: 'Program Files' }));
    expect(onOpenWindow).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'accessDeniedErrorWindow', title: 'Error' }));
    fireEvent.click(tree().getByRole('button', { name: 'Online Services' }));
    expect(onOpenWindow).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'onlineServicesWindow' }));
    expect(tree().getAllByRole('button', { name: 'Recycle Bin' })).toHaveLength(2);

    fireEvent.click(tree().getByRole('button', { name: 'Collapse (C:)' }));
    expect(tree().queryByRole('button', { name: 'Program Files' })).not.toBeInTheDocument();
    fireEvent.click(tree().getByRole('button', { name: 'Expand (C:)' }));
    expect(tree().getByRole('button', { name: 'Program Files' })).toBeInTheDocument();
  });

  test('Online Services holds Internet Explorer and the two web links', () => {
    const onOpenWindow = jest.fn();
    render(<OnlineServices onOpenWindow={onOpenWindow} />);
    expect(contents().getAllByRole('button')).toHaveLength(3);
    fireEvent.doubleClick(contents().getByRole('button', { name: 'Internet Explorer' }));
    expect(onOpenWindow).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'internetExplorerWindow' }));
    fireEvent.click(tree().getByRole('button', { name: 'Desktop' }));
    expect(onOpenWindow).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'windowsExplorerWindow' }));
  });

  test.each([
    ['GitHub', 'https://github.com/jQueryousGeorge'],
    ['LinkedIn', 'https://www.linkedin.com/in/t-skidmore']
  ])('%s in Online Services opens in a new tab', (name, url) => {
    const open = jest.spyOn(window, 'open').mockImplementation(() => null);
    render(<OnlineServices onOpenWindow={jest.fn()} />);
    fireEvent.doubleClick(contents().getByRole('button', { name }));
    expect(open).toHaveBeenCalledWith(url, '_blank', 'noopener,noreferrer');
    open.mockRestore();
  });

  test('a path that does not exist stays on a real folder', () => {
    expect(resolveFolders(['nope'])).toEqual([EXPLORER_TREE]);
    expect(resolveFolders(['..', '..', 'etc'])).toEqual([EXPLORER_TREE]);
    expect(resolveFolders(['computer-files', 'nope']).map((folder) => folder.id)).toEqual(['desktop', 'computer-files']);
    // An app is not a folder, so it cannot be walked into.
    expect(resolveFolders(['myComputer'])).toEqual([EXPLORER_TREE]);
  });
});
