import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import CardList from './components/CardList';
import data from './data/full-products.json';

afterEach(cleanup);
const h = React.createElement;
const renderList = (products = data) => render(h(MemoryRouter, null, h(CardList, { data: products })));
const cards = () => within(screen.getByTestId('product-list')).getAllByRole('link');
const search = value => fireEvent.change(screen.getByRole('searchbox'), { target: { value } });

describe('Product gallery', () => {
  it('shows ten products and disables Previous initially', () => {
    renderList();
    expect(cards()).toHaveLength(10);
    expect(screen.getByRole('button', { name: 'Previous' }).disabled).toBe(true);
    expect(cards()[0].getAttribute('href')).toBe(`/product/${data[0].id}`);
  });
  it('moves forward and back using the pagination controls', () => {
    renderList();
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(cards()[0].getAttribute('href')).toBe(`/product/${data[10].id}`);
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
    expect(cards()[0].getAttribute('href')).toBe(`/product/${data[0].id}`);
  });
  it('disables Next on a partial final page', () => {
    renderList(data.slice(0, 12));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(cards()).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Next' }).disabled).toBe(true);
  });
  it('disables Next on an exactly full final page', () => {
    renderList(data.slice(0, 20));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(cards()).toHaveLength(10);
    expect(screen.getByRole('button', { name: 'Next' }).disabled).toBe(true);
  });
  it('filters all tags without case or surrounding whitespace sensitivity', () => {
    renderList();
    search('  TEXTURE  ');
    const matches = data.filter(p => p.tags.some(t => t.title.toLowerCase().includes('texture')));
    expect(screen.getByRole('status').textContent).toContain(`of ${matches.length} prints`);
    expect(cards()[0].getAttribute('href')).toBe(`/product/${matches[0].id}`);
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(cards()[0].getAttribute('href')).toBe(`/product/${matches[10].id}`);
  });
  it('resets the page when searching and restores the list when cleared', () => {
    renderList();
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    search('nature');
    expect(screen.getByRole('button', { name: 'Previous' }).disabled).toBe(true);
    search('');
    expect(cards()).toHaveLength(10);
    expect(cards()[0].getAttribute('href')).toBe(`/product/${data[0].id}`);
  });
  it('handles no matches and an empty dataset', () => {
    renderList();
    search('no-such-tag-987654321');
    expect(screen.getByRole('status').textContent).toBe('No prints match this tag.');
    expect(screen.getByRole('button', { name: 'Next' }).disabled).toBe(true);
    expect(screen.getByRole('button', { name: 'Previous' }).disabled).toBe(true);
    cleanup();
    renderList([]);
    expect(screen.getByRole('status').textContent).toBe('No prints match this tag.');
  });
});

describe('Routes', () => {
  it('opens a product detail and returns to the gallery', () => {
    render(h(MemoryRouter, null, h(App)));
    fireEvent.click(cards()[0]);
    expect(screen.getByText(`Product ID: ${data[0].id}`)).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Tags' })).toBeTruthy();
    fireEvent.click(screen.getByRole('link', { name: 'Back to products' }));
    expect(screen.getByRole('heading', { name: 'Explore the prints' })).toBeTruthy();
  });
  it('handles an unknown product and an unknown page', () => {
    render(h(MemoryRouter, { initialEntries: ['/product/missing'] }, h(App)));
    expect(screen.getByRole('heading', { name: 'Product not found' })).toBeTruthy();
    cleanup();
    render(h(MemoryRouter, { initialEntries: ['/missing'] }, h(App)));
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeTruthy();
  });
});
