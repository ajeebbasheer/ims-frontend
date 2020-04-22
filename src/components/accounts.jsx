import React, { Component } from "react";
import { Header, Icon, Grid, Button, Divider } from "semantic-ui-react";
import AddStudentFee from "./forms/addStudentFee";
import AddIncomeForm from "./forms/addIncomForm";

class Accounts extends Component {
  state = {
    item: 1,
  };

  handleOnClick = (item) => {
    this.setState({ item: item });
  };

  render() {
    const { item } = this.state;

    return (
      <>
        <Header as="h2" dividing>
          <Icon name="money bill alternate outline" />
          <Header.Content>Accounts</Header.Content>
        </Header>
        <Grid padded={true} columns="two">
          <Grid.Column width="3">
            <Button.Group vertical>
              <Divider horizontal>
                <Header as="h4">Income</Header>
              </Divider>
              <button
                className="ui green animated  border button"
                onClick={() => this.handleOnClick(1)}
              >
                <span className="visible content">Student Fee</span>
                <span className="hidden content">
                  <i className="hand point right icon"></i>
                </span>
              </button>
              <button
                className="ui green animated border button"
                onClick={() => this.handleOnClick(2)}
              >
                <span className="visible content">Book Sale</span>
                <span className="hidden content">
                  <i className="hand point right icon"></i>
                </span>
              </button>
              <button
                className="ui green animated border button"
                onClick={() => this.handleOnClick(3)}
              >
                <span className="visible content">Other Income</span>
                <span className="hidden content">
                  <i className="hand point right icon"></i>
                </span>
              </button>
              <Divider horizontal>
                <Header as="h4">Expense</Header>
              </Divider>
              <button
                className="ui red animated border button"
                onClick={() => this.handleOnClick(4)}
              >
                <span className="visible content">Faculty Fee</span>
                <span className="hidden content">
                  <i className="hand point right icon"></i>
                </span>
              </button>
              <button
                className="ui red animated border button"
                onClick={() => this.handleOnClick(5)}
              >
                <span className="visible content">Rent</span>
                <span className="hidden content">
                  <i className="hand point right icon"></i>
                </span>
              </button>
              <button
                className="ui red animated border button"
                onClick={() => this.handleOnClick(6)}
              >
                <span className="visible content">Salary</span>
                <span className="hidden content">
                  <i className="hand point right icon"></i>
                </span>
              </button>
              <button
                className="ui red animated border button"
                onClick={() => this.handleOnClick(7)}
              >
                <span className="visible content">Advertisements</span>
                <span className="hidden content">
                  <i className="hand point right icon"></i>
                </span>
              </button>
              <button
                className="ui red animated border button"
                onClick={() => this.handleOnClick(8)}
              >
                <span className="visible content">Other Expense</span>
                <span className="hidden content">
                  <i className="hand point right icon"></i>
                </span>
              </button>
            </Button.Group>
          </Grid.Column>
          <Grid.Column width="13">
            {item === 1 && <AddStudentFee title="Student Fee" />}
            {item === 2 && <AddStudentFee title="Book Sale" />}
            {item === 3 && <AddStudentFee title="Other Income" />}
            {item === 4 && <AddStudentFee title="Faculty Fee" />}
            {item === 5 && <AddStudentFee title="Rent" />}
            {item === 6 && <AddStudentFee title="Salary" />}
            {item === 7 && <AddStudentFee title="Advertisement" />}
            {item === 8 && <AddStudentFee title="Other Expense" />}
          </Grid.Column>
        </Grid>
      </>
    );
  }
}

export default Accounts;
