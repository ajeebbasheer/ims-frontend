import React, { Component } from "react";
import { connect } from "react-redux";
import { Button, Header, Icon, Grid } from "semantic-ui-react";
import { Link } from "react-router-dom";
import Students from "./students";
import StatComponent from "./helpers/statComponent";

class Batch extends Component {
  state = {
    batch: "",
  };

  getBatch = (batchId) => {
    const batches = this.props.batches[this.props.currentBranch._id];
    return batches.find((bat) => bat._id === batchId);
  };

  componentDidMount() {
    this.setState({ batch: this.getBatch(this.props.match.params.id) });
  }

  render() {
    const { batch } = this.state;

    return (
      <>
        <Header as="h1" dividing>
          <Icon name="th" />
          <Header.Content>
            {batch.name}
            <Header.Subheader as="h6">{batch.code}</Header.Subheader>
          </Header.Content>
        </Header>
        <Grid padded={true} columns="one">
          <Grid.Column width="16">
            <StatComponent />
            <Students batch={batch._id} />
          </Grid.Column>
          {/* <Grid.Column width="4">
            <Button
              as={Link}
              content="Add Student"
              primary
              to={{
                pathname: `/students/${batch._id}`,
              }}
            />
          </Grid.Column> */}
        </Grid>
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    currentBranch: state.entities.branches.currentBranch,
    batches: state.entities.batches.itemsByBranch,
  };
};

export default connect(mapStateToProps, null)(Batch);
