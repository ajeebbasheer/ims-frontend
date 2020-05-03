import { toast } from "react-toastify";
import logger from "../../services/logService";

const toastmessage = (store) => (next) => (action) => {
  // Log the action detalis to console so that we can track it in Sentry.
  // All actions dispatched by apiCallBegan will come here. So this is the
  // single point to log the payload data. Log object data to two lowels.

  if (action.type === "api/callSuccess") {
    if (action.payload.toastInfo.doToast) {
      if (action.payload.status === "OK")
        if (action.payload.toastInfo.onKO === "FROM_STATUS")
          toast.success(action.payload.data.status);
        else toast.success(action.payload.toastInfo.onOK);
      else {
        if (action.payload.toastInfo.onKO === "FROM_STATUS")
          toast.error(action.payload.data.status);
        else toast.error(action.payload.toastInfo.onKO);
      }
    }
  } else if (action.type === "api/callFailed") {
    toast.error(action.payload);
  } else return next(action);
};

export default toastmessage;
