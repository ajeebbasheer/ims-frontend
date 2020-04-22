import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "./api";

// createSlice = createAction + createReducer
const slice = createSlice({
  name: "accounts",
  initialState: {
    items: null,
    incomeTypes: [],
    expenseTypes: [],
    loading: false,
    lastFetch: null,
  },

  reducers: {
    incExpTypesReceived: (accounts, action) => {
      accounts.incomeTypes = action.payload.data.income_types;
      accounts.expenseTypes = action.payload.data.expense_types;
    },
    incExpTypesAdded: (accounts, action) => {
      const newType = action.payload.data.data;
      if (newType.type === "INC") {
        accounts.incomeTypes.push(newType);
      } else if (newType.type === "EXP") {
        accounts.expenseTypes.push(newType);
      } else {
        console.log("Type is neither INC nor EXP");
      }
    },
  },
});

export const { incExpTypesReceived, incExpTypesAdded } = slice.actions;

export default slice.reducer;

// Action Creators
const url = "/accounts";

export const addIncExpType = (type) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/addtype",
      method: "post",
      data: type,
      toast: {
        success: "Added new Inc/Exp Type",
        error: "Something went wrong",
      },
      onSuccess: incExpTypesAdded.type,
    })
  );
};
