import React from "react";
import { Route, Redirect } from "react-router-dom";
import auth from "../../services/authService";
import ErrorBoundary from "./errorBoundary";

const ProtectedRoute = ({ path, component: Component, render, ...rest }) => {
  return (
    <Route
      {...rest}
      render={(props) => {
        if (!auth.getUser())
          return (
            <Redirect
              to={{
                pathname: "/login",
                state: { from: props.location },
              }}
            />
          );
        return Component ? (
          <ErrorBoundary>
            <Component {...props} />
          </ErrorBoundary>
        ) : (
          render(props)
        );
      }}
    />
  );
};

export default ProtectedRoute;
