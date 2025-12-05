import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./slices/authSlice"
import policyReducer from "./slices/policySlice"
import cartReducer from "./slices/cartSlice"

const store = configureStore({
  reducer: {
    auth: authReducer,
    policy: policyReducer,
    cart: cartReducer,
  },
})

export default store
