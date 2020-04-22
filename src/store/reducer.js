import { combineReducers } from "redux";
import entitiesReducer from "./entities";

// reducer -> entities -> branches
// ................... -> batches

export default combineReducers({
  entities: entitiesReducer,
});
