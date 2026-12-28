import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import cartReducer, { addItem } from '../../store/cartSlice';
import ProductCardForCart from './ProductCardForCart';

const product = {
  id: 1,
  name: 'AI',
  price: 7.5,
  quantity: 2,
  image: '/products/AI.png',
  description: 'Green ornament',
};

it('updates the cost and disables plus when stock runs out', () => {
  const store = configureStore({ reducer: { cart: cartReducer } });
  store.dispatch(addItem({ productId: 1, quantity: 1 }));

  render(
    <Provider store={store}>
      <ul>
        <ProductCardForCart product={product} />
      </ul>
    </Provider>,
  );

  const plus = screen.getByRole('button', { name: '+' });
  fireEvent.click(plus);

  expect(screen.getByText('Cost: 15.0$')).toBeInTheDocument();
  expect(plus).toBeDisabled();

  fireEvent.click(screen.getByRole('button', { name: '-' }));

  expect(screen.getByText('Cost: 7.5$')).toBeInTheDocument();
  expect(plus).toBeEnabled();
});
