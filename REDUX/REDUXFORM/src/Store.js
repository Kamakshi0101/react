import { configureStore } from "@reduxjs/toolkit";
import formReducer from "./FormSlice";

const store = configureStore({
  reducer: {
    Form: formReducer,
  },
});

export default store;
