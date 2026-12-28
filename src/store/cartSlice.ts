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
    decreaseQuantity: (state, action: PayloadAction<number>) => {
      const itemIndex = state.items.findIndex((item) => item.productId === action.payload);
      if (itemIndex === -1) return;
      const item = state.items[itemIndex];
      if (item.quantity <= 1) {
        state.items.splice(itemIndex, 1);
        return;
      }
      item.quantity -= 1;
    },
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
export const { addItem, decreaseQuantity } = cartSlice.actions;
