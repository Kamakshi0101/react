import themeReducer from "./ThemeSlice";
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: {
    
    Theme: themeReducer,
  },
});
export default store;