import React, { Component } from "react";
import { Header } from "semantic-ui-react";
import { connect } from "react-redux";
import Statistics from "./common/statistics";
import StatComponent from "./helpers/statComponent";

class Home extends Component {
  state = {};

  render() {
    return (
      <>
        <Header content="Dashboard" block color="blue" size="huge"></Header>
        <Statistics />
        <StatComponent />
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    currentBranch: state.entities.branches.currentBranch,
  };
};

export default connect(mapStateToProps, null)(Home);
