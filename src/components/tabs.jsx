import React, { Component } from "react";
import { Menu } from "semantic-ui-react";

class Tabs extends Component {
  state = { activeItem: "Dashboard" };

  handleItemClick = (e, { name }) => this.setState({ activeItem: name });

  render() {
    const { activeItem } = this.state;
    return (
      <div>
        <Menu attached="top" tabular>
          <Menu.Item
            name="Dashboard"
            active={activeItem === "Dashboard"}
            onClick={this.handleItemClick}
          />
          <Menu.Item
            name="Batches"
            active={activeItem === "Batches"}
            onClick={this.handleItemClick}
          />
          <Menu.Item
            name="Accounts"
            active={activeItem === "Accounts"}
            onClick={this.handleItemClick}
          />
        </Menu>
        {/* {activeItem === "Dashboard" && <SelectionForm />}
        {activeItem === "Batches" && <DHCPDump />}
        {activeItem === "Accounts" && <Subnets />} */}
      </div>
    );
  }
}

export default Tabs;
