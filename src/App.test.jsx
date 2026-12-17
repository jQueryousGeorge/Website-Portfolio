import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders the desktop and opens About Me from its icon', () => {
    render(<App />);
    const aboutIcon = screen.getByRole('button', { name: 'About Me' });
    fireEvent.doubleClick(aboutIcon);
    expect(screen.getByRole('heading', { name: 'About Me' })).toBeInTheDocument();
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
