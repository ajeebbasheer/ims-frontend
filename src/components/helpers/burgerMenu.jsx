import React, { Component } from "react";
import { connect } from "react-redux";
import { scaleRotate as Menu } from "react-burger-menu";
import { Link } from "react-router-dom";
import { Header, Dropdown } from "semantic-ui-react";
import { getBranch } from "../../store/branches";

class BurgerMenu extends Component {
  state = {};

  createOptions = (branches) => {
    const options = [];
    for (let branch of branches) {
      const item = { key: branch._id, text: branch.name, value: branch._id };
      options.push(item);
    }
    return options;
  };

  render() {
    const { list, currentBranch } = this.props.branches;

    const selectedBranch = currentBranch._id;
    const options = this.createOptions(list);

    return (
      <Menu {...this.props}>
        <Header as="h3" block>
          ICA Management System
        </Header>
        <Link to="/home">Home</Link>
        <Link to="/birdview">Bird View</Link>
        <Dropdown
          onChange={this.props.handleChange}
          options={options}
          placeholder="Choose Branch"
          value={selectedBranch}
        />
      </Menu>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    branches: state.entities.branches,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    handleChange: (e, { value }) => {
      dispatch(getBranch(value));
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(BurgerMenu);
