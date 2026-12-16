import { configureStore } from "@reduxjs/toolkit";
import { productReducer } from "./reducers/ProductReducer";
import { errorReducer } from "./reducers/errorReducer";
import cartReducer from "./reducers/cartReducer";
import { authReducer } from "./reducers/authReducer";
import { paymentMethodReducer } from "./reducers/paymentMethodReducer";
import { AdminReducer } from "./reducers/AdminReducer";
import { orderReducer } from "./reducers/orderReducer";
import { sellerReducer } from "./reducers/sellerReducer";


// get data from local storage from browser
const cartItems = localStorage.getItem("cartItems")
    ? JSON.parse(localStorage.getItem("cartItems"))
    : [];

const auth = localStorage.getItem("auth")
    ? JSON.parse(localStorage.getItem("auth"))
    : null;    

const initialState = {
    carts: {
        cart: cartItems
    },
    auth:{
        user:auth,
        address:null
    },


};

const store = configureStore({
    reducer: {
        products: productReducer,
        errors: errorReducer,
        carts: cartReducer,
        auth:authReducer,
        payment:paymentMethodReducer,
        admin:AdminReducer,
        order:orderReducer,
        seller:sellerReducer,

    },
    preloadedState: initialState,
});

export default store;