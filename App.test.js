import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';
test('renders professional profile and career history', () => {
  render(<App />);
  expect(screen.getByRole('heading', {name: 'Chris Selwood.'})).toBeTruthy();
  expect(screen.getByRole('heading', {name: 'Data Engineer'})).toBeTruthy();
});
