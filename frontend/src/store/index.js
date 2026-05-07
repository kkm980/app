import { configureStore } from "@reduxjs/toolkit";
import blogReducer from "./blogSlice";
import themeReducer from "./themeSlice";

export const store = configureStore({
  reducer: {
    blog: blogReducer,
    theme: themeReducer,
  },
});
