import { createSlice } from "@reduxjs/toolkit";
import {
  getCartStorageKey,
  getSessionUserId,
  updateCart,
} from "../../../Utils/cartUtils";
import { logout, setCredentials } from "../auth/authSlice";

const emptyCartState = () => ({
  cartItems: [],
  shippingAddress: {},
  paymentMethod: "PayPal",
});

const loadCartForUser = (userId) => {
  const key = getCartStorageKey(userId);
  if (!key) return emptyCartState();
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : emptyCartState();
  } catch {
    return emptyCartState();
  }
};

const initialState = loadCartForUser(getSessionUserId());

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const userId = getSessionUserId();
      if (!userId) return state;

      const { user, rating, numReviews, reviews, ...item } = action.payload;
      const existItem = state.cartItems.find((x) => x._id === item._id);

      if (existItem) {
        state.cartItems = state.cartItems.map((x) =>
          x._id === existItem._id ? item : x
        );
      } else {
        state.cartItems = [...state.cartItems, item];
      }
      return updateCart(state, userId);
    },

    removeFromCart: (state, action) => {
      const userId = getSessionUserId();
      if (!userId) return state;

      state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
      return updateCart(state, userId);
    },

    saveShippingAddress: (state, action) => {
      const userId = getSessionUserId();
      if (!userId) return;
      state.shippingAddress = action.payload;
      localStorage.setItem(getCartStorageKey(userId), JSON.stringify(state));
    },

    savePaymentMethod: (state, action) => {
      const userId = getSessionUserId();
      if (!userId) return;
      state.paymentMethod = action.payload;
      localStorage.setItem(getCartStorageKey(userId), JSON.stringify(state));
    },

    clearCartItems: (state) => {
      const userId = getSessionUserId();
      state.cartItems = [];
      if (userId) {
        localStorage.setItem(getCartStorageKey(userId), JSON.stringify(state));
      }
    },

    resetCart: () => emptyCartState(),
  },
  extraReducers: (builder) => {
    builder
      .addCase(setCredentials, (_state, action) =>
        loadCartForUser(action.payload?._id)
      )
      .addCase(logout, () => emptyCartState());
  },
});

export const {
  addToCart,
  removeFromCart,
  savePaymentMethod,
  saveShippingAddress,
  clearCartItems,
  resetCart,
} = cartSlice.actions;

export default cartSlice.reducer;
