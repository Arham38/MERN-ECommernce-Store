export const addDecimals = (num) => {
  return (Math.round(num * 100) / 100).toFixed(2);
};

export const getCartStorageKey = (userId) => (userId ? `cart_${userId}` : null);

export const getSessionUserId = () => {
  try {
    const raw = sessionStorage.getItem("userInfo");
    return raw ? JSON.parse(raw)?._id || null : null;
  } catch {
    return null;
  }
};

export const updateCart = (state, userId = getSessionUserId()) => {
  // Calculate the items price
  state.itemsPrice = addDecimals(
    state.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  );

  // Calculate the shipping price
  state.shippingPrice = addDecimals(state.itemsPrice > 100 ? 0 : 10);

  // Calculate the tax price
  state.taxPrice = addDecimals(Number((0.15 * state.itemsPrice).toFixed(2)));

  // Calculate the total price
  state.totalPrice = (
    Number(state.itemsPrice) +
    Number(state.shippingPrice) +
    Number(state.taxPrice)
  ).toFixed(2);

  // Save the cart to localStorage for the signed-in user
  const key = getCartStorageKey(userId);
  if (key) {
    localStorage.setItem(key, JSON.stringify(state));
  }

  return state;
};
