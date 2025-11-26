// src/redux/store.js
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

import cartReducer from "./cartSlice";
import wishlistReducer from "./wishlistSlice";
import orderReducer from "./orderSlice";

// 🔥 Get logged-in user ID (to isolate data per user)
const user = JSON.parse(localStorage.getItem("user"));
const userId = user?._id || "guest"; // fallback for non-logged users

// 🔥 Persist config — UNIQUE for each logged-in user
const persistConfig = {
  key: `root-${userId}`,   // 👈 Every user gets different storage
  storage,
  whitelist: ["cart", "wishlist", "orders"], // persist these slices
};

// Combine reducers
const rootReducer = combineReducers({
  cart: cartReducer,
  wishlist: wishlistReducer,
  orders: orderReducer,
});

// Apply persist reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Create store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// Create persistor
export const persistor = persistStore(store);
