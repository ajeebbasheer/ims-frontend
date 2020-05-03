import logger from "../services/logService";
import { combineReducers } from "redux";
import { apiCallBegan } from "./api";
import batchReducer, { batchesReceived } from "./batches";
import studentReducer, { studentsReceived } from "./students";
import accountReducer, {
  accountsReceived,
  incExpTypesReceived,
} from "./accounts";
import branchReducer, { branchesReceived, storeLoaded } from "./branches";
import enquiryReducer, { enquiriesReceived } from "./enquiries";
import userReducer from "./users";

export default combineReducers({
  branches: branchReducer,
  batches: batchReducer,
  students: studentReducer,
  enquiries: enquiryReducer,
  accounts: accountReducer,
  users: userReducer,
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
          accountsReceived.type,
          enquiriesReceived.type,
          incExpTypesReceived.type,
        ],
        onComplete: storeLoaded.type,
        toastInfo: {
          doToast: false,
          onOK: "",
          onKO: "",
        },
      })
    );
  } catch (error) {
    logger.log("Exception in initializeAllStores", error);
  }
};
