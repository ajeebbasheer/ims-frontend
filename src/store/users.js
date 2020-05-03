import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "./api";

// createSlice = createAction + createReducer
const slice = createSlice({
  name: "users",
  initialState: {
    login: false,
    registered: false,
    loading: false,
    lastFetch: null,
  },

  reducers: {
    loginSuccess: (users, action) => {
      const jwt = action.payload.data.token;
      console.log("JWT", jwt);
      // localstorage is available in all browsers. You can see the localStorage data
      // under Application tab in the browser
      localStorage.setItem("token", jwt);
      //   setJWT(jwt);
      // props.history will have the browser history. Here you can call the push method to
      // navigate the user to a different address.
      users.login = true;
    },
    registered: (users, action) => {
      users.registered = true;
    },
  },
});

export const { loginSuccess, registered } = slice.actions;

export default slice.reducer;

// Action Creators
const url = "/users";

export const registerUser = (user) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/adduser",
      method: "post",
      data: user,
      toastRespStatus: true,
      onSuccess: registered.type,
      toastInfo: {
        doToast: true,
        onOK: "Register Successful",
        onKO: "FROM_STATUS",
      },
    })
  );
};

export const LoginUser = (user) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/auth",
      method: "post",
      data: user,
      toastRespStatus: true,
      onSuccess: loginSuccess.type,
      toastInfo: {
        doToast: true,
        onOK: "Login Successful",
        onKO: "Invalid Username or Password",
      },
    })
  );
};
