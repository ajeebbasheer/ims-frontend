import React, { Component } from "react";
import { Button, Header, Icon, Grid } from "semantic-ui-react";
import { Link } from "react-router-dom";
import StatComponent from "./helpers/statComponent";

class BirdView extends Component {
  state = {};
  render() {
    return (
      <>
        <Header as="h2" dividing>
          <Icon name="adn" />
          <Header.Content>BirdView</Header.Content>
        </Header>
        <Grid padded={true} columns="two">
          <Grid.Column width="3">
            <Button.Group basic vertical widths="3">
              <Button
                as={Link}
                content="Add Branch"
                primary
                to="/birdview/addbranch"
              />
              <Button
                as={Link}
                content="Add Batch"
                primary
                to="/birdview/addbatch"
              />
              <Button
                as={Link}
                content="Add Inc/Exp Type"
                primary
                to="/birdview/addtype"
              />
              <Button
                as={Link}
                content="Register User"
                primary
                to="/register"
              />
            </Button.Group>
          </Grid.Column>
          <Grid.Column width="13">
            <StatComponent />
          </Grid.Column>
        </Grid>
      </>
    );
  }
}

export default BirdView;
