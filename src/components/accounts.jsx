import React, { Component } from "react";
import { Header, Icon, Grid, Button, Divider } from "semantic-ui-react";
import AddStudentFee from "./forms/addStudentFee";
import AddIncomeForm from "./forms/addIncomForm";
import AddExpenseForm from "./forms/addExpenseForm";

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
                <Header as="h4"></Header>
              </Divider>
              <button
                className="ui green animated  border button"
                onClick={() => this.handleOnClick(1)}
              >
                <span className="visible content">Income</span>
                <span className="hidden content">
                  <i className="hand point right icon"></i>
                </span>
              </button>
              <Divider horizontal>
                <Header as="h4"></Header>
              </Divider>
              <button
                className="ui red animated border button"
                onClick={() => this.handleOnClick(2)}
              >
                <span className="visible content">Expenses</span>
                <span className="hidden content">
                  <i className="hand point right icon"></i>
                </span>
              </button>
            </Button.Group>
          </Grid.Column>
          <Grid.Column width="13">
            {item === 1 && <AddStudentFee title="Add Income" />}
            {item === 2 && <AddExpenseForm title="Add Expense" />}
          </Grid.Column>
        </Grid>
      </>
    );
  }
}

export default Accounts;
