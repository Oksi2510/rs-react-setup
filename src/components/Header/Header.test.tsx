import { configureStore } from '@reduxjs/toolkit';
import { createMemoryHistory, createRouter, RouterContextProvider } from '@tanstack/react-router';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ThemeProvider } from '../../context/ThemeContext';
import { routeTree } from '../../routeTree.gen';
import cartReducer, { addItem } from '../../store/cartSlice';
import Header from './Header';

const product = {
  id: 1,
  name: 'AI',
  price: 7.5,
  quantity: 2,
  image: '/products/AI.png',
  description: 'Green ornament',
};

it('shows the cart totals and switches the theme', () => {
  const store = configureStore({ reducer: { cart: cartReducer } });
  store.dispatch(addItem({ productId: 1, quantity: 2 }));
  const router = createRouter({ routeTree, history: createMemoryHistory() });

  render(
    <RouterContextProvider router={router}>
      <Provider store={store}>
        <ThemeProvider>
          <Header products={[product]} />
        </ThemeProvider>
      </Provider>
    </RouterContextProvider>,
  );

  expect(screen.getByText('Total quantity: 2')).toBeInTheDocument();
  expect(screen.getByText('Total price: $15.00')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Light' }));

  expect(screen.getByRole('button', { name: 'Dark' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Dark' }));

  expect(screen.getByRole('button', { name: 'Light' })).toBeInTheDocument();
});
