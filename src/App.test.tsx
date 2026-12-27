import { render, screen } from '@testing-library/react';
import { App } from './App';
import { ThemeProvider } from './context/ThemeContext';

describe('App', () => {
  it('renders the catalog link', async () => {
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>,
    );

    expect(await screen.findByRole('link', { name: 'Catalog' })).toBeInTheDocument();
  });
  it('renders the catalog link', async () => {
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>,
    );

    expect(await screen.findByRole('link', { name: 'Cart' })).toBeInTheDocument();
  });
});
