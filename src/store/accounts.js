import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "./api";

// createSlice = createAction + createReducer
const slice = createSlice({
  name: "accounts",
  initialState: {
    income: [],
    expense: [],
    incomeByBranch: null,
    expenseByBranch: null,
    incomeTypes: [],
    expenseTypes: [],
    loading: false,
    lastFetch: null,
  },

  reducers: {
    accountsReceived: (accounts, action) => {
      accounts.income = action.payload.data.income;
      accounts.expense = action.payload.data.expense;
      accounts.incomeByBranch = action.payload.data.income_by_branch;
      accounts.expenseByBranch = action.payload.data.expense_by_branch;
      accounts.loading = false;
      accounts.lastFetch = Date.now();
    },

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
  accountsReceived,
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
      headers: localStorage.getItem("token"),
      onSuccess: incExpTypesAdded.type,
      toastInfo: {
        doToast: true,
        onOK: "Added New Income/Expense Type",
        onKO: "FROM_STATUS",
      },
    })
  );
};

export const addIncome = (income) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/addincome",
      method: "post",
      data: income,
      toastInfo: {
        doToast: true,
        onOK: "Added New Income",
        onKO: "FROM_STATUS",
      },
      onSuccess: incomeAdded.type,
    })
  );
};

export const addExpense = (expense) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/addexpense",
      method: "post",
      data: expense,
      toastInfo: {
        doToast: true,
        onOK: "Added New Expense",
        onKO: "FROM_STATUS",
      },
      onSuccess: expenesAdded.type,
    })
  );
};
