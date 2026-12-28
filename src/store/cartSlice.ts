import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type CartItem = {
  productId: number;
  quantity: number;
};

const initState: { items: CartItem[] } = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: initState,
  reducers: {
    addItem: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      if (action.payload.quantity <= 0) return;
      const existingItem = state.items.find((item) => {
        return item.productId === action.payload.productId;
      });
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },
  },
});

export default cartSlice.reducer;
export const { addItem } = cartSlice.actions;
