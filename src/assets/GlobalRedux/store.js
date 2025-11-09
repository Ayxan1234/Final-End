import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./Features/ProductSlice/ProductSlice";
import wishlistSlice from "./Features/wishlist/WishlistSlice";
import CardSlice from "./Features/Addtocard/AddtocardSlice";
import registerReducer from './Features/Register/registerSlice'
import loginReducer from "./Log in/FormLoginSlice"
import adminSlice from "./Features/Admin/AdminSlice"

export const store = configureStore({
  reducer: {
    product: productSlice,
    wishlist: wishlistSlice,
    addCard: CardSlice,
    register: registerReducer,
    login: loginReducer,
    admin: adminSlice,
  },
});

export default store;
