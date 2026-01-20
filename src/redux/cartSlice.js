import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [], // { id, name, price, qty, image, category }
    totalQty: 0,
  },
  reducers: {
    // ADD ITEM
    addToCart: (state, action) => {
      const item = action.payload;
      const existingItem = state.items.find(
        (i) => i.id === item.id
      );

      if (existingItem) {
        existingItem.qty += 1;
      } else {
        state.items.push({ ...item, qty: 1 });
      }

      state.totalQty += 1;
    },

    // REMOVE ONE QTY
    decreaseQty: (state, action) => {
      const item = state.items.find(
        (i) => i.id === action.payload
      );

      if (!item) return;

      item.qty -= 1;
      state.totalQty -= 1;

      // If qty reaches 0 → remove item
      if (item.qty === 0) {
        state.items = state.items.filter(
          (i) => i.id !== action.payload
        );
      }
    },

    // REMOVE ITEM COMPLETELY (optional)
    removeItemCompletely: (state, action) => {
      const item = state.items.find(
        (i) => i.id === action.payload
      );

      if (!item) return;

      state.totalQty -= item.qty;
      state.items = state.items.filter(
        (i) => i.id !== action.payload
      );
    },
  },
});

export const {
  addToCart,
  decreaseQty,
  removeItemCompletely,
} = cartSlice.actions;

export default cartSlice.reducer;
