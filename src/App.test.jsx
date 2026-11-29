import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

function renderApp() {
  return render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
}

test('renders products heading', () => {
  renderApp();

  expect(
    screen.getByRole('heading', { name: 'Products' })
  ).toBeTruthy();
});

test('displays total products', () => {
  renderApp();

  expect(
    screen.getByText('346 products found')
  ).toBeTruthy();
});

test('renders search input', () => {
  renderApp();

  expect(
    screen.getByPlaceholderText('Tag Search')
  ).toBeTruthy();
});

test('disables Previous button on first page', () => {
  renderApp();

  const previousButton = screen.getByRole('button', {
    name: 'Previous'
  });

  expect(previousButton.disabled).toBe(true);
});

test('navigates to next page', () => {
  renderApp();

  fireEvent.click(
    screen.getByRole('button', { name: 'Next' })
  );

  expect(
    screen.getByText('Page 2 of 35')
  ).toBeTruthy();
});

test('filters products by tags', () => {
  renderApp();

  fireEvent.change(
    screen.getByPlaceholderText('Tag Search'),
    { target: { value: 'marble' } }
  );

  fireEvent.click(
    screen.getByRole('button', { name: 'Search' })
  );

  expect(
    screen.getByText('2 products found')
  ).toBeTruthy();
});

test('displays message when no products match', () => {
  renderApp();

  fireEvent.change(
    screen.getByPlaceholderText('Tag Search'),
    { target: { value: 'zzzz12345' } }
  );

  fireEvent.click(
    screen.getByRole('button', { name: 'Search' })
  );

  expect(
    screen.getByText('No products found')
  ).toBeTruthy();
});