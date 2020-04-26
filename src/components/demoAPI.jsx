import React, { Component } from "react";
import ReactJson from "react-json-view";
import { Button, Segment, Header } from "semantic-ui-react";
import { connect } from "react-redux";
import { loadBranches } from "../store/branches";
import ReactTableItem from "./helpers/reactTableItem";
import StudentsTable from "./helpers/studentsTable";

const data = [
  { name: "ajeeb", place: "vettom", fees: 100 },
  { name: "kajal", place: "java cottage", fees: 300 },
  { name: "kajal", place: "java cottage", fees: 200 },
];

class DemoAPI extends Component {
  state = { branches: this.props.branches };

  render() {
    // console.log("BRANCHES", this.props.branches);
    return <StudentsTable data={data} />;

    return (
      <>
        <Header>DDD</Header>
        <Header>DEMO API</Header>

        <Button content="loadItems" onClick={this.props.handleLoad}></Button>

        <Segment style={{ overflow: "auto", maxHeight: 400 }}>
          <ReactJson
            src={this.props.branches}
            theme="summerfruit:inverted"
            iconStyle="triangle"
            displayDataTypes="true"
            displayObjectSize="true"
            collapsed="true"
            enableClipboard="true"
          />
        </Segment>
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    branches: state.entities.branches.list,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    handleLoad: () => dispatch(loadBranches()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(DemoAPI);
