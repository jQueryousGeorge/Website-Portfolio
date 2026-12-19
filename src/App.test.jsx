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
});
