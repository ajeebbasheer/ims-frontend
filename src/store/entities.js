import logger from "../services/logService";
import { combineReducers } from "redux";
import { apiCallBegan } from "./api";
import branchReducer from "./branches";
import batchReducer from "./batches";
import studentReducer from "./students";
import accountReducer from "./accounts";
import { branchesReceived, storeLoaded } from "./branches";
import { batchesReceived } from "./batches";
import { studentsReceived } from "./students";
import { incExpTypesReceived } from "./accounts";

export default combineReducers({
  branches: branchReducer,
  batches: batchReducer,
  students: studentReducer,
  accounts: accountReducer,
});

// this action creator is defined here because this will update all stores.
// actions to be dispatched is given as a list. Verify that the api middleware will
// dispatch appropriate actions and the array indexes are correct.
export const initializeAllStores = () => (dispatch, getState) => {
  try {
    return dispatch(
      apiCallBegan({
        url: "all/init", // this url need to be updated in the backend
        method: "post",
        data: { all: "ALL" },
        onInitialize: [
          branchesReceived.type,
          batchesReceived.type,
          studentsReceived.type,
          incExpTypesReceived.type,
        ],
        onComplete: storeLoaded.type,
      })
    );
  } catch (error) {
    logger.log("Exception in initializeAllStores", error);
  }
};
