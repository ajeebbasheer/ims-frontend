import { configureStore, getDefaultMiddleware } from "@reduxjs/toolkit";
import reducer from "./reducer";
import api from "./middleware/api";
import toastmessage from "./middleware/toastmessage";

export default function () {
  return configureStore({
    reducer,
    middleware: [...getDefaultMiddleware(), api, toastmessage],
  });
}
