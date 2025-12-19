import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice.ts";
import datasetReducer from "./datasetSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    datasets: datasetReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
