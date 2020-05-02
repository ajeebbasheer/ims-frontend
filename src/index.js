import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import * as serviceWorker from "./serviceWorker";
import logger from "./services/logService";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import configureStore from "./store/configStore";
import { initializeAllStores } from "./store/entities";
import "./index.css";
import "./styles.css";
import "bootstrap/dist/css/bootstrap.css";
import "font-awesome/css/font-awesome.css";
import "semantic-ui-css/semantic.min.css";

// At the time of build itself, all the environment
// variable will be replaced by it's actual value
console.log("ENV VARIABLES: ", process.env);

// initialize Sentry
logger.init();

// initialize Redux store
const store = configureStore();

// initialize all required data
store.dispatch(initializeAllStores());

// Provider will automatically provide store to all children.
ReactDOM.render(
  <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>,
  document.getElementById("root")
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
