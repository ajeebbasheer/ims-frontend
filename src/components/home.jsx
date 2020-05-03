import React, { Component } from "react";
import { Header, Message } from "semantic-ui-react";
import { connect } from "react-redux";
import Statistics from "./common/statistics";
import StatComponent from "./helpers/statComponent";
import AccountsTable from "./helpers/accountsTable";

class Home extends Component {
  state = { updateFlag: false };

  componentDidUpdate(prevProps) {
    if (
      prevProps.incomeByBranch !== this.props.incomeByBranch ||
      prevProps.expenseByBranch !== this.props.expenseByBranch ||
      prevProps.currentBranch !== this.props.currentBranch
    ) {
      console.log("Updated Income");
      this.setState({ updateFlag: !this.state.updateFlag });
    }
  }
  render() {
    const { incomeByBranch, expenseByBranch, currentBranch } = this.props;
    const incomeList = incomeByBranch[currentBranch._id];
    const expenseList = expenseByBranch[currentBranch._id];

    const incomeCount = incomeList.length;
    const expenseCount = expenseList.length;

    return (
      <>
        <Header content="Dashboard" block color="blue" size="huge"></Header>
        <Statistics />
        <StatComponent />
        <Header content="Income" dividing color="teal" size="medium"></Header>
        {incomeCount >= 0 && <AccountsTable data={incomeList} type="income" />}
        <Header content="Expenses" dividing color="red" size="medium"></Header>
        {expenseCount >= 0 && (
          <AccountsTable data={expenseList} type="expense" />
        )}
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    currentBranch: state.entities.branches.currentBranch,
    incomeByBranch: state.entities.accounts.incomeByBranch,
    expenseByBranch: state.entities.accounts.expenseByBranch,
  };
};

export default connect(mapStateToProps, null)(Home);
