import cartReducer, { addItem, decreaseQuantity } from './cartSlice';
import { store } from './store';

it('adds more units to an existing cart item', () => {
  const state = cartReducer(undefined, addItem({ productId: 1, quantity: 2 }));
  const nextState = cartReducer(state, addItem({ productId: 1, quantity: 1 }));

  expect(nextState.items).toEqual([{ productId: 1, quantity: 3 }]);
});

it('does not add a cart item with zero quantity', () => {
  const state = cartReducer(undefined, addItem({ productId: 1, quantity: 0 }));

  expect(state.items).toEqual([]);
});

it('removes the item when the last unit is taken out', () => {
  const state = cartReducer(undefined, addItem({ productId: 1, quantity: 1 }));
  const nextState = cartReducer(state, decreaseQuantity(1));

  expect(nextState.items).toEqual([]);
});

it('saves the cart to localStorage when it changes', () => {
  const item = { productId: 1, quantity: 1 };
  store.dispatch(addItem(item));

  expect(localStorage.getItem('mini-shop-cart')).toBe(JSON.stringify([item]));

  store.dispatch(decreaseQuantity(1));
  localStorage.removeItem('mini-shop-cart');
});
