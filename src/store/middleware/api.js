import axios from "axios";
import * as actions from "../api";

axios.defaults.baseURL = process.env.REACT_APP_API_URL;

const api = ({ dispatch }) => (next) => async (action) => {
  // fire API only if it is a apiCallBegan action.
  if (action.type !== actions.apiCallBegan.type) return next(action);

  console.log("Action: ", action.type, action.payload);

  const {
    url,
    method,
    data,
    headers,
    onStart,
    onSuccess,
    onError,
    onInitialize,
    onComplete,
    toastInfo,
  } = action.payload;
  // if onStart key is preset in the payload, then dispatch the action came as value.

  const options = {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "DELETE, POST, GET, OPTIONS, PUT",
      "Access-Control-Expose-Headers": "x-auth-token",
      "x-auth-token": localStorage.getItem("token"),
    },
  };

  if (onStart) dispatch({ type: onStart });

  next(action);

  try {
    const response = await axios.request({
      baseURL: axios.defaults.baseURL,
      url,
      method,
      data,
      options,
    });

    console.log("API Response: ", response);
    // ---- General ---
    // bydefalt middleware dispatch this action. This let the other middlewares know that the API call was success, you can
    // make decisions accordingly. like logging, notifying,toasting etc.

    const payload = {
      toastInfo: toastInfo,
      status: response.data.status,
      data: response.data.data,
    };

    dispatch(actions.apiCallSuccess(payload));
    // --- Specific ---
    // dispatch these actions only if payload of apiCallBegan contains these keys. Actions must be provided as values.
    if (onSuccess) dispatch({ type: onSuccess, payload: response.data });
    // To display toast message

    // payload should contain an array of actions to dispatch
    if (onInitialize) {
      for (let action of onInitialize)
        dispatch({ type: action, payload: response.data });
    }

    if (onComplete) dispatch({ type: onComplete, payload: response.data });
  } catch (error) {
    // General
    dispatch(actions.apiCallFailed(error.message));
    // Specific
    if (onError) dispatch({ type: onError, payload: error.message });
  }
};

export default api;
