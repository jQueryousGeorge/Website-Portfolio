import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders the desktop and opens About Me from its icon', () => {
    render(<App initialPhase="desktop" />);
    const aboutIcon = screen.getByRole('button', { name: 'About Me' });
    fireEvent.doubleClick(aboutIcon);
    expect(screen.getByRole('heading', { name: 'Tyler Skidmore' })).toBeInTheDocument();
  });

  test('About Me shows the headshot', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'About Me' }));
    expect(screen.getByRole('img', { name: 'Tyler Skidmore' })).toHaveAttribute(
      'src',
      '/assets/images/headshot.jpg'
    );
  });

  test('About Me ends with quick links to the resume and Skills', () => {
    const open = jest.spyOn(window, 'open').mockImplementation(() => null);
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'About Me' }));
    fireEvent.click(screen.getByRole('button', { name: "Tyler's Resume" }));
    expect(open).toHaveBeenCalledWith('/assets/Tyler-Skidmore-Resume.pdf', '_blank', 'noopener,noreferrer');
    fireEvent.click(screen.getByRole('button', { name: 'Open My Skills' }));
    expect(screen.getByRole('heading', { name: 'Skills' })).toBeInTheDocument();
    open.mockRestore();
  });

  test('Projects ends with a button that opens Skills', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Projects' }));
    fireEvent.click(screen.getByRole('button', { name: 'Open My Skills' }));
    expect(screen.getByRole('heading', { name: 'Skills' })).toBeInTheDocument();
  });

  test('the Taskbar has a pinned Resume button', () => {
    const open = jest.spyOn(window, 'open').mockImplementation(() => null);
    render(<App initialPhase="desktop" />);
    fireEvent.click(screen.getByRole('button', { name: 'Resume' }));
    expect(open).toHaveBeenCalledWith('/assets/Tyler-Skidmore-Resume.pdf', '_blank', 'noopener,noreferrer');
    open.mockRestore();
  });

  test('a single click selects a Desktop icon until it is opened or something else is clicked', () => {
    render(<App initialPhase="desktop" />);
    const icon = screen.getByRole('button', { name: 'Recycle Bin' });
    fireEvent.click(icon);
    expect(icon).toHaveClass('selected');
    fireEvent.mouseDown(document.body);
    expect(icon).not.toHaveClass('selected');
    fireEvent.click(icon);
    fireEvent.doubleClick(icon);
    expect(icon).not.toHaveClass('selected');
  });

  test('opening a program that is already open brings its window to the front', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Recycle Bin' }));
    fireEvent.doubleClick(screen.getByRole('button', { name: 'About Me' }));
    const zIndexOf = (title) => Number(
      [...document.querySelectorAll('.window')].find((el) => within(el).queryAllByText(title).length > 0).style.zIndex
    );
    expect(zIndexOf('About Me')).toBeGreaterThan(zIndexOf('Recycle Bin'));
    fireEvent.doubleClick(document.querySelector('.desktop-icon[aria-label="Recycle Bin"]'));
    expect(zIndexOf('Recycle Bin')).toBeGreaterThan(zIndexOf('About Me'));
  });

  test('Display: picking a colour sets the wallpaper back to (None)', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'My Computer' }));
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Control Panel' }));
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Display' }));
    fireEvent.click(screen.getByRole('option', { name: 'Clouds' }));
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(document.documentElement.style.getPropertyValue('--desktop-wallpaper')).not.toBe('');
    fireEvent.click(screen.getByRole('option', { name: 'Eggplant' }));
    expect(screen.getByRole('option', { name: '(None)' })).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(document.documentElement.style.getPropertyValue('--desktop-wallpaper')).toBe('');
    expect(document.documentElement.style.getPropertyValue('--desktop-bg')).toBe('#400040');
    fireEvent.click(screen.getByRole('option', { name: 'Windows 95 Teal (default)' }));
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
  });

  test('opens Projects with both project cards', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Projects' }));
    expect(screen.getByText('RaceLens')).toBeInTheDocument();
    expect(screen.getByText('TMDb Movies Application')).toBeInTheDocument();
  });

  test('opens Contact Me with the LinkedIn link', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Contact Me' }));
    expect(screen.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/t-skidmore'
    );
  });

  test('opens Contact Me with the GitHub link', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Contact Me' }));
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/jQueryousGeorge'
    );
  });

  test('Windows Explorer is on the Desktop', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Windows Explorer' }));
    const titleBar = () => document.querySelector('.window .title-bar-text');
    expect(titleBar()).toHaveTextContent('Exploring - C:\\Windows\\Users\\Tyler_Portfolio\\Desktop');
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Computer Files' }));
    expect(titleBar()).toHaveTextContent('Exploring - C:\\Windows\\Users\\Tyler_Portfolio\\Desktop\\Computer Files');
  });

  test('deleting in Windows Explorer opens an Error box that closes with Okay', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Windows Explorer' }));
    fireEvent.click(screen.getByRole('button', { name: 'Skills' }));
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(screen.getByText('Task Failed Successfully')).toBeInTheDocument();
    expect(document.querySelector('.window.active .title-bar-text')).toHaveTextContent('Error');
    fireEvent.click(screen.getByRole('button', { name: 'Okay' }));
    expect(screen.queryByText('Task Failed Successfully')).not.toBeInTheDocument();
  });

  test('an error opened from a window that is not in front still opens in front', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Windows Explorer' }));
    fireEvent.doubleClick(screen.getAllByRole('button', { name: 'Welcome' })[0]);
    expect(document.querySelector('.window.active .title-bar-text')).toHaveTextContent('Welcome');
    fireEvent.click(screen.getByRole('button', { name: 'Program Files' }));
    expect(document.querySelector('.window.active .title-bar-text')).toHaveTextContent('Error');
  });

  test('My Computer holds every program', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'My Computer' }));
    const folder = within(document.querySelector('.folder-view'));
    ['Skills', 'Control Panel', 'Printers', 'Calculator', 'Help'].forEach((name) => {
      expect(folder.getByRole('button', { name })).toBeInTheDocument();
    });
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Control Panel' }));
    expect(screen.getByRole('button', { name: 'Date/Time' })).toBeInTheDocument();
  });

  test('Recycle Bin lists its built-in files', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Recycle Bin' }));
    expect(screen.getByText('Tyler-Resume-Final-4.doc')).toBeInTheDocument();
    expect(screen.getByText('13 object(s)')).toBeInTheDocument();
  });

  test('Start > Run > winver shows the About Windows image', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.click(screen.getByText('Run...'));
    const input = screen.getByLabelText('Open:');
    fireEvent.change(input, { target: { value: 'winver' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByRole('img', { name: 'About Windows 95' })).toBeInTheDocument();
  });

  test('the commands file opens read-only in Notepad', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.click(screen.getByText('Run...'));
    const input = screen.getByLabelText('Open:');
    fireEvent.change(input, { target: { value: 'commands' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    const file = screen.getByRole('textbox', { name: 'commands-for-run-program.txt' });
    expect(file).toHaveAttribute('readonly');
    expect(file.value).toContain('winver');
    expect(file.value).toContain('control');
  });

  test('Control Panel > Display changes the desktop colour to a listed colour', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.mouseEnter(screen.getByText('Settings'));
    fireEvent.click(screen.getByText('Control Panel'));
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Display' }));
    fireEvent.click(screen.getByRole('option', { name: 'Navy' }));
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(document.documentElement.style.getPropertyValue('--desktop-bg')).toBe('#000080');
  });

  test('Contact Me opens inside the Exchange frame with Inbox as the open folder', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Contact Me' }));
    expect(screen.getAllByText('Inbox - Microsoft Exchange').length).toBeGreaterThan(0);
    const inbox = screen.getByText('Inbox').closest('.exchange-folder');
    expect(inbox).toHaveClass('open', 'highlighted');
    // The other folders cannot be opened, so clicking one never moves the highlight
    const outbox = screen.getByText('Outbox').closest('.exchange-folder');
    fireEvent.click(outbox);
    expect(outbox).not.toHaveClass('highlighted');
    expect(inbox).toHaveClass('open', 'highlighted');
    expect(screen.getByLabelText('Message:')).toBeInTheDocument();
  });

  test('Recycle Bin shows its menu bar, title-bar icon and total size', () => {
    const { container } = render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Recycle Bin' }));
    expect(screen.getByText('710,656 bytes')).toBeInTheDocument();
    expect(container.querySelector('.recycle-bin .win95-menu-bar')).toHaveTextContent('FileEditViewHelp');
    expect(container.querySelector('.title-bar .title-bar-icon')).toBeInTheDocument();
  });

  test('Help: Next walks the topics, wraps around, and Cancel closes Help', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.click(within(document.querySelector('.start-menu')).getByText('Help'));
    const topics = screen.getAllByRole('button').filter((button) => button.classList.contains('help-topic'));
    expect(topics[0]).toHaveClass('selected');
    const next = screen.getByRole('button', { name: 'Next' });
    fireEvent.click(next);
    expect(topics[1]).toHaveClass('selected');
    for (let i = 1; i < topics.length; i += 1) fireEvent.click(next);
    expect(topics[0]).toHaveClass('selected');
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('button', { name: 'Next' })).not.toBeInTheDocument();
  });

  test('Help has an acknowledgement that the site is not affiliated with Microsoft', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.click(within(document.querySelector('.start-menu')).getByText('Help'));
    fireEvent.click(screen.getByText('About this site'));
    expect(screen.getByText(/not affiliated with, sponsored by, or endorsed by Microsoft/)).toBeInTheDocument();
  });

  test('Welcome opens from its Desktop icon and Close closes it', () => {
    render(<App initialPhase="desktop" />);
    expect(screen.queryByText('Did you know...')).not.toBeInTheDocument();
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Welcome' }));
    expect(screen.getByText('Did you know...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: "What's New" })).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(document.querySelector('.welcome-buttons button:not([aria-disabled])'));
    expect(screen.queryByText('Did you know...')).not.toBeInTheDocument();
  });

  test('WordPad and Notepad both have File > Save As...', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.click(screen.getByText('Run...'));
    const input = screen.getByLabelText('Open:');
    fireEvent.change(input, { target: { value: 'wordpad' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByRole('textbox', { name: 'Document' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'File' }));
    expect(screen.getByRole('menuitem', { name: 'Save As...' })).toBeInTheDocument();
    // The floppy-disk button on the toolbar saves too
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  test('Help is on the Desktop', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Help' }));
    expect(screen.getByRole('heading', { name: 'Welcome' })).toBeInTheDocument();
  });

  test('Control Panel > Display sets a wallpaper from the list', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.mouseEnter(screen.getByText('Settings'));
    fireEvent.click(screen.getByText('Control Panel'));
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Display' }));
    fireEvent.click(screen.getByRole('option', { name: 'Clouds' }));
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(document.documentElement.style.getPropertyValue('--desktop-wallpaper')).toMatch(/^url\(/);
    fireEvent.click(screen.getByRole('option', { name: '(None)' }));
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(document.documentElement.style.getPropertyValue('--desktop-wallpaper')).toBe('');
  });

  test('the Taskbar tray shows only the clock', () => {
    const { container } = render(<App initialPhase="desktop" />);
    const tray = container.querySelector('.system-tray-right');
    expect(tray.querySelectorAll('img')).toHaveLength(0);
    expect(tray).toHaveTextContent(/^\d{1,2}:\d{2} (AM|PM)$/);
  });

  test('Control Panel > Sounds lists the startup sound', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.mouseEnter(screen.getByText('Settings'));
    fireEvent.click(screen.getByText('Control Panel'));
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Sounds' }));
    expect(screen.getByRole('option', { name: 'Start Windows' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
  });
});
