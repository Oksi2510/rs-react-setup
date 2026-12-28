import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

const cartStorageKey = 'mini-shop-cart';

function loadCartItems() {
  try {
    const savedCart = localStorage.getItem(cartStorageKey);
    const savedItems = savedCart === null ? [] : JSON.parse(savedCart);
    if (!Array.isArray(savedItems)) return [];
    const isValid = savedItems.every(
      (item) =>
        item !== null &&
        typeof item === 'object' &&
        'productId' in item &&
        typeof item.productId === 'number' &&
        'quantity' in item &&
        typeof item.quantity === 'number',
    );
    if (!isValid) return [];
    return savedItems;
  } catch {
    return [];
  }
}
export const store = configureStore({
  reducer: { cart: cartReducer },
  preloadedState: { cart: { items: loadCartItems() } },
});

store.subscribe(() => {
  const cartItems = store.getState().cart.items;
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cartItems));
  } catch {}
});
export type RootState = ReturnType<typeof store.getState>;
