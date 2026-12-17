import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import DesktopIcon from './DesktopIcon';

const setCoarsePointer = (isCoarse) => {
  window.matchMedia = jest.fn().mockImplementation((query) => ({
    matches: query === '(pointer: coarse)' ? isCoarse : false,
    media: query,
    addListener: jest.fn(),
    removeListener: jest.fn(),
  }));
};

describe('DesktopIcon', () => {
  afterEach(() => {
    delete window.matchMedia;
  });

  test('opens on double-click', () => {
    setCoarsePointer(false);
    const onOpen = jest.fn();
    render(<DesktopIcon label="About Me" onDoubleClick={onOpen} />);
    fireEvent.doubleClick(screen.getByRole('button', { name: 'About Me' }));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  test('a single click does not open it with a mouse', () => {
    setCoarsePointer(false);
    const onOpen = jest.fn();
    render(<DesktopIcon label="About Me" onDoubleClick={onOpen} />);
    fireEvent.click(screen.getByRole('button', { name: 'About Me' }));
    expect(onOpen).not.toHaveBeenCalled();
  });

  test('a single tap opens it on a touch screen', () => {
    setCoarsePointer(true);
    const onOpen = jest.fn();
    render(<DesktopIcon label="About Me" onDoubleClick={onOpen} />);
    fireEvent.click(screen.getByRole('button', { name: 'About Me' }));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  test('Enter opens it from the keyboard', () => {
    setCoarsePointer(false);
    const onOpen = jest.fn();
    render(<DesktopIcon label="About Me" onDoubleClick={onOpen} />);
    fireEvent.keyDown(screen.getByRole('button', { name: 'About Me' }), { key: 'Enter' });
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
