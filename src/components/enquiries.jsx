import React, { Component } from "react";
import { Header, Icon } from "semantic-ui-react";

class Enquiries extends Component {
  state = {};
  render() {
    return (
      <>
        <Header as="h2" dividing>
          <Icon name="phone" />
          <Header.Content>Enquiries</Header.Content>
        </Header>
      </>
    );
  }
}

export default Enquiries;
