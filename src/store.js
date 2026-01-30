import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./redux/slices/authSlice"
// import productSlice from "./redux/slices/productSlice"

export const store=configureStore({
    reducer:{
       auth:authSlice,
    //    product:productSlice
    }
})