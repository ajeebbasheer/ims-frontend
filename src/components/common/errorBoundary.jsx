import React, { Component } from "react";
import ReactDOM from "react-dom";
import { Message } from "semantic-ui-react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  componentDidCatch(error, info) {
    this.setState({ hasError: true });
  }
  render() {
    if (this.state.hasError) {
      return (
        <Message negative>
          <Message.Header>Oops!!! Something went wrong</Message.Header>
        </Message>
      );
    } else {
      return this.props.children;
    }
  }
}

export default ErrorBoundary;
