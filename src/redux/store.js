import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import searchReducer from "./searchSlice"; // ✅ THIS LINE WAS MISSING

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    search: searchReducer,
  },
});
