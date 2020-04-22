import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "./api";

// createSlice = createAction + createReducer
const slice = createSlice({
  name: "batches",
  initialState: {
    list: null,
    itemsByBranch: null,
    currentBatch: "ALL",
    loading: false,
    lastFetch: null,
  },

  reducers: {
    batchesRequested: (batches, action) => {
      batches.loading = true;
    },
    batchesReceived: (batches, action) => {
      batches.list = action.payload.data.batches;
      batches.itemsByBranch = action.payload.data.batches_by_branch;
      batches.loading = false;
      batches.lastFetch = Date.now();
    },

    batchesRequestFailed: (batches, action) => {
      batches.loading = false;
    },
    batchAdded: (batches, action) => {
      const newBatch = action.payload.data.data;
      batches.list.push(newBatch);
      if (!(newBatch.branchId in batches.itemsByBranch))
        batches.itemsByBranch[newBatch.branchId] = [];
      batches.itemsByBranch[newBatch.branchId].push(newBatch);
    },
    batchSelect: (batches, action) => {
      batches.currentbatch = action.payload.data.data;
    },
    setCurrentBatch: (batches, action) => {
      if (action.payload.set) {
        batches.currentBatch = action.payload.batch;
      } else {
        batches.currentBatch = "ALL";
      }
    },
  },
});

// named export. this need to imported with same name inside parenthesis
export const {
  batchesRequested,
  batchesReceived,
  batchAdded,
  batchSelect,
  currentbatchesReceived,
  setCurrentBatch,
} = slice.actions;

// default export. this can be imported by anyname without parantheis
export default slice.reducer;

// Action Creators
const url = "/batches";

export const loadBatches = (branch) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/getall",
      method: "post",
      data: { branchId: branch },
      onStart: batchesRequested.type,
      onSuccess: batchesReceived.type,
    })
  );
};

export const getBatch = (id) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/getbatch",
      method: "post",
      data: { _id: id },
      toast: { success: "batch Changed" },
      onSuccess: batchSelect.type,
    })
  );
};

export const addBatch = (batch) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/addbatch",
      method: "post",
      data: batch,
      toast: { success: "Added new batch" },
      onSuccess: batchAdded.type,
    })
  );
};

export const deleteBatch = (id) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/deletebatch",
      method: "post",
      data: { _id: id },
    })
  );
};
