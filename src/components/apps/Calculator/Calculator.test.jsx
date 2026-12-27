import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Calculator from './Calculator';

const press = (...keys) => keys.forEach((key) => fireEvent.click(screen.getByRole('button', { name: key })));
const display = () => document.querySelector('.calc-display-text').textContent;

describe('Calculator', () => {
  test('adds, multiplies and divides', () => {
    render(<Calculator />);
    press('7', '*', '8', '=');
    expect(display()).toBe('56');
    press('C', '1', '2', '.', '5', '-', '2', '=');
    expect(display()).toBe('10.5');
    press('C', '9', '/', '0', '=');
    expect(display()).toBe('Error');
  });

  test('hides floating-point leftovers', () => {
    render(<Calculator />);
    press('.', '1', '+', '.', '2', '=');
    expect(display()).toBe('0.3');
  });

  test('stops taking digits once the display is full', () => {
    render(<Calculator />);
    for (let i = 0; i < 30; i += 1) press('9');
    expect(display()).toBe('9'.repeat(16));
  });

  test('shows an M while a number is in memory, and never stores an error', () => {
    render(<Calculator />);
    const light = () => document.querySelector('.calc-memory-light').textContent;
    press('5', 'MS');
    expect(light()).toBe('M');
    press('C', 'MR');
    expect(display()).toBe('5');
    press('MC');
    expect(light()).toBe('');
    press('1', '/', '0', '=', 'MS');
    expect(light()).toBe('');
  });
});
