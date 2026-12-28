import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import cartReducer, { addItem } from '../../store/cartSlice';
import CartPage from './CartPage';

const product = {
  id: 1,
  name: 'AI',
  price: 7.5,
  quantity: 2,
  image: '/products/AI.png',
  description: 'Green ornament',
};

it('shows only products in the cart and removes the last unit', () => {
  const store = configureStore({ reducer: { cart: cartReducer } });
  store.dispatch(addItem({ productId: 1, quantity: 1 }));

  render(
    <Provider store={store}>
      <CartPage products={[product, { ...product, id: 2, name: 'Gemini' }]} />
    </Provider>,
  );

  expect(screen.getByRole('heading', { name: 'AI' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Gemini' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: '-' }));

  expect(screen.queryByRole('heading', { name: 'AI' })).not.toBeInTheDocument();
});
