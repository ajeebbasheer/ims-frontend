import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "./api";

// createSlice = createAction + createReducer
const slice = createSlice({
  name: "branches",
  initialState: {
    list: null,
    currentBranch: null,
    loading: false,
    lastFetch: null,
    storeReady: false,
  },

  reducers: {
    storeLoaded: (branches, action) => {
      branches.storeReady = true;
    },
    branchesRequested: (branches, action) => {
      branches.loading = true;
    },
    branchesReceived: (branches, action) => {
      branches.list = action.payload.data.branches;
      if (!branches.currentBranch) branches.currentBranch = branches.list[0];
      branches.loading = false;
      branches.lastFetch = Date.now();
    },

    branchesRequestFailed: (branches, action) => {
      branches.loading = false;
    },
    branchAdded: (branches, action) => {
      branches.list.push(action.payload.data.data);
    },
    branchSelect: (branches, action) => {
      branches.currentBranch = action.payload.data.data;
    },
  },
});

export const {
  storeLoaded,
  branchesRequested,
  branchesReceived,
  branchAdded,
  branchSelect,
  currentBranchesReceived,
} = slice.actions;

export default slice.reducer;

// Action Creators
const url = "/branches";

export const loadBranches = () => (dispatch, getState) => {
  // const { lastFetch } = getState().entities.branches;
  // const diffInMinutes = moment().diff(moment(lastFetch), "minutes");
  // if (diffInMinutes < 10) return;
  return dispatch(
    apiCallBegan({
      url: url + "/getall",
      method: "post",
      data: { all: "ALL" },
      onStart: branchesRequested.type,
      onSuccess: branchesReceived.type,
    })
  );
};

export const getBranch = (id) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/getbranch",
      method: "post",
      data: { _id: id },
      toast: { success: "Branch Changed", error: "Something went wrong" },
      onSuccess: branchSelect.type,
    })
  );
};

export const addBranch = (branch) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/addbranch",
      method: "post",
      data: branch,
      toast: { success: "Added new branch", error: "Something went wrong" },
      onSuccess: branchAdded.type,
    })
  );
};

export const deleteBranch = (id) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/deletebranch",
      method: "post",
      data: { _id: id },
    })
  );
};
