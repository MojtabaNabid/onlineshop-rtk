import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/product/productSlice";
import cartReducer from "../features/cart/cartSlice"

const CART_STORAGE_KEY = "cart"

function loadCart() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY)
    if(savedCart === null) return undefined;

    const cart = JSON.parse(savedCart)
    return Array.isArray(cart?.selectedItems) ? cart : undefined;
  } catch (error) {
    return undefined
  }
}


const store = configureStore({
  reducer: {
    product: productReducer,
    cart: cartReducer,
  },
  preloadedState: {
    cart: loadCart(),
  }
});

let previousCart = store.getState().cart;

store.subscribe(() => {
  const cart = store.getState().cart
  if(cart === previousCart) return;

  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    previousCart = cart;
  } catch (error) {
    console.log("Could not save cart", error)
  }
})

export default store;
