import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders the desktop and opens About Me from its icon', () => {
    render(<App />);
    const aboutIcon = screen.getByRole('button', { name: 'About Me' });
    fireEvent.doubleClick(aboutIcon);
    expect(screen.getByRole('heading', { name: 'Tyler Skidmore' })).toBeInTheDocument();
  });

  test('About Me shows the headshot', () => {
    render(<App />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'About Me' }));
    expect(screen.getByRole('img', { name: 'Tyler Skidmore' })).toHaveAttribute(
      'src',
      '/assets/images/headshot.jpg'
    );
  });

  test('opens Projects with both project cards', () => {
    render(<App />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Projects' }));
    expect(screen.getByText('RaceLens')).toBeInTheDocument();
    expect(screen.getByText('TMDb Movies Application')).toBeInTheDocument();
  });

  test('opens Contact Me with the LinkedIn link', () => {
    render(<App />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Contact Me' }));
    expect(screen.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/t-skidmore'
    );
  });

  test('opens Contact Me with the GitHub link', () => {
    render(<App />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Contact Me' }));
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/jQueryousGeorge'
    );
  });

  test('Windows Explorer is on the Desktop', () => {
    render(<App />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Windows Explorer' }));
    expect(screen.getByText('C:\\Windows\\Users\\Tyler_Portfolio\\Desktop')).toBeInTheDocument();
  });

  test('My Computer holds every program', () => {
    render(<App />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'My Computer' }));
    ['Skills', 'Control Panel', 'Printers', 'Calculator', 'Help'].forEach((name) => {
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
    });
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Control Panel' }));
    expect(screen.getByRole('button', { name: 'Date/Time' })).toBeInTheDocument();
  });

  test('Recycle Bin lists its built-in files', () => {
    render(<App />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Recycle Bin' }));
    expect(screen.getByText('Tyler-Resume-Final-4.doc')).toBeInTheDocument();
    expect(screen.getByText('13 object(s)')).toBeInTheDocument();
  });

  test('Start > Run > winver shows the About Windows image', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.click(screen.getByText('Run...'));
    const input = screen.getByLabelText('Open:');
    fireEvent.change(input, { target: { value: 'winver' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByRole('img', { name: 'About Windows 95' })).toBeInTheDocument();
  });

  test('the commands file opens read-only in Notepad', () => {
    render(<App />);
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
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.mouseEnter(screen.getByText('Settings'));
    fireEvent.click(screen.getByText('Control Panel'));
    fireEvent.doubleClick(screen.getByRole('button', { name: 'Display' }));
    fireEvent.click(screen.getByRole('option', { name: 'Navy' }));
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(document.documentElement.style.getPropertyValue('--desktop-bg')).toBe('#000080');
  });
});
