import React, { Component } from "react";
import { Menu, Image, Message } from "semantic-ui-react";
import { connect } from "react-redux";
import UserProfile from "./userProfile";
import BurgerMenu from "./helpers/burgerMenu";
import { Link, NavLink } from "react-router-dom";
import { setCurrentBatch } from "../store/batches";
import logoICA from "../assets/images/icalogo.png";

class MainHeader extends Component {
  state = {
    activeItem: "Home",
  };

  handleItemClick = (e, { name }) => {
    console.log("event", name);
    this.setState({ activeItem: name });
    // set current batch to ALL when user select top tabs
    this.props.unsetCurrentBatch();
  };

  render() {
    const { activeItem } = this.state;
    const { user } = this.props;

    return (
      <div className="sticky-mainheader">
        <Menu primary="true" inverted size="large">
          <Menu.Menu position="left">
            <BurgerMenu
              pageWrapId={"page-wrap"}
              outerContainerId={"outer-container"}
            />
            <Menu.Item>
              <Image src={logoICA} size="small" className="logo-item " />
            </Menu.Item>
          </Menu.Menu>

          <Menu.Menu position="right">
            <Message color="black" className="branch-item ">
              {this.props.currentBranch.name}
            </Message>

            {!user && (
              <>
                <Menu.Item as={Link} to="/login" name="Login" icon="user" />
                <Menu.Item
                  as={Link}
                  to="/register"
                  name="Register"
                  icon="user plus"
                />
              </>
            )}
            {user && (
              <>
                <Menu.Item as={Link} to="/home" name={user.user} icon="group" />
                <Menu.Item
                  as={Link}
                  to="/logout"
                  name="Logout"
                  icon="remove user"
                />
              </>
            )}
          </Menu.Menu>
        </Menu>
        {user && (
          <Menu pointing secondary size="tiny">
            <Menu.Item
              as={Link}
              to="/servers"
              name="Home"
              icon="home"
              active={activeItem === "Home"}
              onClick={this.handleItemClick}
            />
            <Menu.Item
              as={Link}
              to="/batches"
              name="Batches"
              icon="group"
              active={activeItem === "Batches"}
              onClick={this.handleItemClick}
            />
            <Menu.Item
              as={Link}
              to="/enquiries"
              name="Enquiries"
              icon="phone square"
              active={activeItem === "Enquiries"}
              onClick={this.handleItemClick}
            />
            <Menu.Item
              as={Link}
              to="/students"
              name="Students"
              icon="student"
              active={activeItem === "Students"}
              onClick={this.handleItemClick}
            />
            <Menu.Item
              as={Link}
              to="/accounts"
              name="Accounts"
              icon="money bill alternate outline"
              active={activeItem === "Accounts"}
              onClick={this.handleItemClick}
            />
          </Menu>
        )}
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    currentBranch: state.entities.branches.currentBranch,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    unsetCurrentBatch: () => {
      // So get students only for that all batches. Set current batch null.
      dispatch(setCurrentBatch({ set: false }));
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(MainHeader);
