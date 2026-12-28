import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import cartReducer from '../../store/cartSlice';
import CatalogPage from './CatalogPage';

const product = {
  id: 1,
  name: 'AI',
  price: 7.5,
  quantity: 2,
  image: '/products/AI.png',
  description: 'Green ornament',
};

it('shows the products from the catalog', () => {
  const store = configureStore({ reducer: { cart: cartReducer } });

  render(
    <Provider store={store}>
      <CatalogPage products={[product, { ...product, id: 2, name: 'Gemini' }]} />
    </Provider>,
  );

  expect(screen.getByRole('heading', { name: 'AI' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Gemini' })).toBeInTheDocument();
});
