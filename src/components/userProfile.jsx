import React from "react";
import { Dropdown, Icon } from "semantic-ui-react";

const options = [
  {
    key: "user",
    text: (
      <span>
        Signed in as <strong>Ajeeb </strong>
      </span>
    ),
    disabled: true,
  },
  { key: "profile", text: "Your Profile" },
  { key: "explore", text: "Explore" },
  { key: "help", text: "Help" },
  { key: "settings", text: "Settings" },
  { key: "sign-out", text: "Sign Out" },
];

const UserProfile = ({ user }) => (
  <Dropdown
    trigger={
      <span>
        <Icon name="user" /> {user}
      </span>
    }
    options={options}
  />
);

export default UserProfile;
