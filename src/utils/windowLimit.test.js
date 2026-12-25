import { canOpenWindow, MAX_WINDOWS, topWindowId } from './windowLimit';

describe('windowLimit', () => {
  test('allows opening when below limit', () => {
    const openWindows = { a: {}, b: {} };
    expect(canOpenWindow(openWindows, 'c', 3)).toBe(true);
  });

  test('blocks opening when at limit', () => {
    const openWindows = { a: {}, b: {}, c: {} };
    expect(canOpenWindow(openWindows, 'd', 3)).toBe(false);
  });

  test('allows focusing existing window even at limit', () => {
    const openWindows = { a: {}, b: {}, c: {} };
    expect(canOpenWindow(openWindows, 'b', 3)).toBe(true);
  });

  test('uses default MAX_WINDOWS when not provided', () => {
    const open = {};
    for (let i = 0; i < MAX_WINDOWS - 1; i++) {
      open['w' + i] = {};
    }
    expect(canOpenWindow(open, 'last')).toBe(true);
  });

  test('topWindowId finds the front-most window still on screen', () => {
    const openWindows = {
      a: { id: 'a', zIndex: 3, isMinimized: false },
      b: { id: 'b', zIndex: 1, isMinimized: false },
      c: { id: 'c', zIndex: 5, isMinimized: false },
      d: { id: 'd', zIndex: 4, isMinimized: true }
    };
    expect(topWindowId(openWindows)).toBe('c');
    expect(topWindowId(openWindows, 'c')).toBe('a');
    expect(topWindowId({ d: openWindows.d }, 'c')).toBeNull();
    expect(topWindowId({})).toBeNull();
  });
});


