import React from "react";
import { Message } from "semantic-ui-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <Message negative>
      <Message.Header>Page Not Found</Message.Header>
      <p>
        Click here to go<Link to="/home">Home</Link>
      </p>
    </Message>
  );
};

export default NotFound;
