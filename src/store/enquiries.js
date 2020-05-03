import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "./api";
import logger from "../services/logService";

// createSlice = createAction + createReducer
const slice = createSlice({
  name: "enquiries",
  initialState: {
    list: [],
    itemsByBranch: null,
    itemsByBatch: null,
    currentenquiry: null,
    loading: false,
    lastFetch: null,
  },

  reducers: {
    enquiriesRequested: (enquiries, action) => {
      enquiries.loading = true;
    },
    enquiriesReceived: (enquiries, action) => {
      enquiries.list = action.payload.data.enquiries;
      enquiries.itemsByBranch = action.payload.data.enquiries_by_branch;
      enquiries.itemsByBatch = action.payload.data.enquiries_by_batch;
      enquiries.loading = false;
      enquiries.lastFetch = Date.now();
    },

    enquiriesRequestFailed: (enquiries, action) => {
      enquiries.loading = false;
    },
    enquiryAdded: (enquiries, action) => {
      const newEnquiry = action.payload.data.data;
      enquiries.list.push(newEnquiry);
      if (!(newEnquiry.branchId in enquiries.itemsByBranch))
        enquiries.itemsByBranch[newEnquiry.branchId] = [];
      enquiries.itemsByBranch[newEnquiry.branchId].push(newEnquiry);

      if (!(newEnquiry.batchId in enquiries.itemsByBatch))
        enquiries.itemsByBatch[newEnquiry.batchId] = [];
      enquiries.itemsByBatch[newEnquiry.batchId].push(newEnquiry);
    },
    enquiryUpdate: (enquiries, action) => {
      console.log("Updated enquiries:", action.payload.data.data);
      const updated_data = action.payload.data.updated_data;
      const { _id: enqId, branchId, batchId } = updated_data;
      let index = enquiries.list.findIndex((x) => x._id === enqId);
      enquiries.list[index] = updated_data;
      index = enquiries.itemsByBranch[branchId].findIndex(
        (x) => x._id === enqId
      );
      enquiries.itemsByBranch[branchId][index] = updated_data;
      index = enquiries.itemsByBatch[batchId].findIndex((x) => x._id === enqId);
      enquiries.itemsByBatch[batchId][index] = updated_data;
    },
    enquirySelect: (enquiries, action) => {
      enquiries.currentenquiry = action.payload.data.data;
    },
  },
});

// named export. this need to imported with same name inside parenthesis
export const {
  enquiriesRequested,
  enquiriesReceived,
  enquiryAdded,
  enquirySelect,
  enquiryUpdate,
  currentEnquiriesReceived,
} = slice.actions;

// default export. this can be imported by anyname without parantheis
export default slice.reducer;

// Action Creators
const url = "/enquiries";

export const loadenquiries = (selector = null) => (dispatch, getState) => {
  const { currentBranch } = getState().entities.branches;

  try {
    if (selector) {
      selector["branch"] = currentBranch._id;
    } else {
      selector = { branch: currentBranch._id };
    }

    return dispatch(
      apiCallBegan({
        url: url + "/getall",
        method: "post",
        data: selector,
        onStart: enquiriesRequested.type,
        onSuccess: enquiriesReceived.type,
        toastInfo: {
          doToast: false,
          onOK: "FROM_STATUS",
          onKO: "FROM_STATUS",
        },
      })
    );
  } catch (error) {
    logger.log(error);
  }
};

// give identifier as a dictionary to mongodb
export const getEnquiry = (identifier) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/getenquiry",
      method: "post",
      data: identifier,
      onSuccess: enquirySelect.type,
      toastInfo: {
        doToast: false,
        onOK: "FROM_STATUS",
        onKO: "FROM_STATUS",
      },
    })
  );
};

export const addEnquiry = (enquiry) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/addenquiry",
      method: "post",
      data: enquiry,
      onSuccess: enquiryAdded.type,
      toastInfo: {
        doToast: true,
        onOK: "Added new enquiry",
        onKO: "FROM_STATUS",
      },
    })
  );
};

export const updateEnquiry = (enquiry) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: "/all/upsert",
      method: "post",
      data: enquiry,
      onSuccess: enquiryUpdate.type,
      toastInfo: {
        doToast: true,
        onOK: "Updated enquiry",
        onKO: "FROM_STATUS",
      },
    })
  );
};

export const deleteEnquiry = (id) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: "/all/delete",
      method: "post",
      data: { _id: id },
      toastInfo: {
        doToast: true,
        onOK: "Deleted Enquiry",
        onKO: "FROM_STATUS",
      },
    })
  );
};
