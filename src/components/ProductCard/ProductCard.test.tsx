import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import cartReducer from '../../store/cartSlice';
import ProductCard from './ProductCard';

const product = {
  id: 1,
  name: 'AI',
  price: 7.5,
  quantity: 2,
  image: '/products/AI.png',
  description: 'Green ornament',
};

it('adds the selected quantity to the cart', () => {
  const store = configureStore({ reducer: { cart: cartReducer } });

  render(
    <Provider store={store}>
      <ul>
        <ProductCard product={product} />
      </ul>
    </Provider>,
  );

  fireEvent.click(screen.getByRole('button', { name: '+' }));
  fireEvent.click(screen.getByRole('button', { name: '+' }));
  fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }));

  expect(store.getState().cart.items).toEqual([{ productId: 1, quantity: 2 }]);
  expect(screen.getByText('Cost: 0.0$')).toBeInTheDocument();
});
