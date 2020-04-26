import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "./api";

// createSlice = createAction + createReducer
const slice = createSlice({
  name: "accounts",
  initialState: {
    items: null,
    incomeTypes: [],
    expenseTypes: [],
    income: [],
    expense: [],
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
    incomeAdded: (accounts, action) => {
      const newIncome = action.payload.data.data;
      accounts.income.push(newIncome);
    },
    expenesAdded: (accounts, action) => {
      const newExpense = action.payload.data.data;
      accounts.expense.push(newExpense);
    },
  },
});

export const {
  incExpTypesReceived,
  incExpTypesAdded,
  incomeAdded,
  expenesAdded,
} = slice.actions;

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

export const addIncome = (type) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/addincome",
      method: "post",
      data: type,
      toast: {
        success: "Added new income",
        error: "Something went wrong",
      },
      onSuccess: incomeAdded.type,
    })
  );
};

export const addExpense = (type) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/addexpense",
      method: "post",
      data: type,
      toast: {
        success: "Added new expense",
        error: "Something went wrong",
      },
      onSuccess: expenesAdded.type,
    })
  );
};
