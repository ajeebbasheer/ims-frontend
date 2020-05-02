import { toast } from "react-toastify";
import logger from "../../services/logService";

const toastmessage = (store) => (next) => (action) => {
  // Log the action detalis to console so that we can track it in Sentry.
  // All actions dispatched by apiCallBegan will come here. So this is the
  // single point to log the payload data. Log object data to two lowels.

  if (action.type === "api/callSuccess") {
    console.log("PAYLOAD", action.payload);
    try {
      toast.success(action.payload.data.status);
    } catch (error) {
      console.log("Response doesn't have status to toast");
    }
  } else if (action.type === "api/callFailed") {
    toast.error(action.payload);
  } else return next(action);
};

export default toastmessage;
