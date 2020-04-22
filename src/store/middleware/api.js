import axios from "axios";
import * as actions from "../api";

const options = {
  headers: {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "DELETE, POST, GET, OPTIONS, PUT",
    // "Access-Control-Allow-Headers":
    //   "append,delete,entries,foreach,get,has,keys,set,values,Authorization"
  },
};

const api = ({ dispatch }) => (next) => async (action) => {
  // fire API only if it is a apiCallBegan action.
  if (action.type !== actions.apiCallBegan.type) return next(action);

  const {
    url,
    method,
    data,
    toast,
    onStart,
    onSuccess,
    onError,
    onInitialize,
    onComplete,
  } = action.payload;

  // if onStart key is preset in the payload, then dispatch the action came as value.
  if (onStart) dispatch({ type: onStart });

  next(action);

  try {
    const response = await axios.request({
      baseURL: "http://127.0.0.1:8085/api",
      url,
      method,
      data,
      options,
    });

    // ---- General ---
    // bydefalt middleware dispatch this action. This let the other middlewares know that the API call was success, you can
    // make decisions accordingly. like logging, notifying,toasting etc.
    dispatch(actions.apiCallSuccess(response.data));

    // --- Specific ---
    // dispatch these actions only if payload of apiCallBegan contains these keys. Actions must be provided as values.
    if (onSuccess) dispatch({ type: onSuccess, payload: response.data });

    // payload should contain an array of actions to dispatch
    if (onInitialize) {
      for (let action of onInitialize)
        dispatch({ type: action, payload: response.data });
    }
    // To display toast message
    if (toast) {
      console.log("DISPLAY TOAST");
      dispatch(actions.apiToastEnabled(toast.success));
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
