import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { App } from './App';
import { ThemeProvider } from './context/ThemeContext';
import { store } from './store/store';

vi.mock('./services/getProducts', () => ({
  getProducts: () => Promise.resolve([]),
}));

describe('App', () => {
  it('renders links to Catalog and Cart', async () => {
    render(
      <Provider store={store}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </Provider>,
    );

    expect(await screen.findByRole('link', { name: 'Catalog' })).toHaveAttribute(
      'href',
      '/catalog',
    );
    expect(screen.getByRole('link', { name: 'Cart' })).toHaveAttribute('href', '/cart');
  });
});
