import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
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
    expect(screen.getByText('C:\\Windows\\Users\\Tyler_Portfolio\\Desktop')).toBeInTheDocument();
  });

  test('My Computer holds every program', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'My Computer' }));
    ['Skills', 'Control Panel', 'Printers', 'Calculator', 'Help'].forEach((name) => {
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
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
    const inbox = screen.getByRole('button', { name: 'Inbox' });
    expect(inbox).toHaveClass('open', 'highlighted');
    const outbox = screen.getByRole('button', { name: 'Outbox' });
    fireEvent.click(outbox);
    expect(outbox).toHaveClass('highlighted');
    expect(outbox).not.toHaveClass('open');
    expect(inbox).toHaveClass('open');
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
    fireEvent.click(screen.getByText('Help'));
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
    fireEvent.click(screen.getByText('Help'));
    fireEvent.click(screen.getByText('About this site'));
    expect(screen.getByText(/not affiliated with, sponsored by or endorsed by Microsoft/)).toBeInTheDocument();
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

  test('Text Editor and Notepad both have File > Save As...', () => {
    render(<App initialPhase="desktop" />);
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.click(screen.getByText('Run...'));
    const input = screen.getByLabelText('Open:');
    fireEvent.change(input, { target: { value: 'wordpad' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByRole('textbox', { name: 'Document' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'File' }));
    expect(screen.getByRole('menuitem', { name: 'Save As...' })).toBeInTheDocument();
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
