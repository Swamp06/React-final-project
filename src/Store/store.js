import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../Features/AuthSlice";
import doctorsSlice from "../Features/DoctorSlice";
import categoriesSlice from "../Features/CategorySlice";
export const store = configureStore({
    reducer:{
        auth: authSlice.reducer,
        doctors: doctorsSlice.reducer,
        categories: categoriesSlice.reducer
        }
})