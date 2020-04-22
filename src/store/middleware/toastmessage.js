import { toast } from "react-toastify";
import logger from "../../services/logService";

const toastmessage = (store) => (next) => (action) => {
  // Log the action detalis to console so that we can track it in Sentry.
  // All actions dispatched by apiCallBegan will come here. So this is the
  // single point to log the payload data. Log object data to two lowels.

  console.log("ACTION", action);
  if (action.type === "api/callSuccess") {
    try {
      console.log(
        "API SUCCESS:",
        action.type,
        action.payload,
        "data" in action.payload ? action.payload.data : ""
      );
    } catch (error) {
      console.log("api response may not have a data field to display");
      logger.log(error);
    }
  } else if (action.type === "api/ToastEnabled") {
    toast.success(action.payload);
  } else if (action.type === "api/callFailed") {
    console.log("API ERROR", action.payload);
    toast.error(action.payload);
  } else return next(action);
};

export default toastmessage;
