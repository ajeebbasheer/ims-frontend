import React, { Component, useState } from "react";
import { connect } from "react-redux";
import Joi from "joi-browser";
import { Form, Header } from "semantic-ui-react";
import "react-semantic-ui-datepickers/dist/react-semantic-ui-datepickers.css";
import { LoginUser } from "../../store/users";
import logger from "../../services/logService";

const emptyFields = {
  username: "",
  password: "",
};

class LoginForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fields: {
        username: "",
        password: "",
      },

      errors: {},
      success: false,
      error: false,
    };
  }

  schema = {
    username: Joi.string().required().label("Username"),
    password: Joi.string().required().label("Password"),
  };

  validate = () => {
    const options = { abortEarly: false };
    const { error } = Joi.validate(this.state.fields, this.schema, options);
    if (!error) return null;

    const errors = {};
    for (let item of error.details) errors[item.path[0]] = item.message;
    return errors;
  };

  validateProperty = ({ name, value }) => {
    const obj = { [name]: value };
    const schema = { [name]: this.schema[name] };
    const { error } = Joi.validate(obj, schema);
    return error ? error.details[0].message : null;
  };

  createBranchOptions = (branches) => {
    const options = [];
    for (let branch of branches) {
      options.push({
        key: branch._id,
        text: branch.name,
        value: branch._id,
      });
    }
    return options;
  };

  handleChange = (e, { name, value }) => {
    console.log("VALUE", name, value);
    e.preventDefault();
    const fields = { ...this.state.fields };
    fields[name] = value;
    this.setState({ fields });
  };

  handleCheckBox = (e, { name, checked }) => {
    const fields = { ...this.state.fields };
    fields[name] = checked;
    this.setState({ fields });
  };

  handleSubmit = () => {
    const errors = this.validate();
    this.setState({ errors: errors || {} });

    if (errors) {
      console.log("Validation Failed.", errors);
      this.setState({ error: true });
      return null;
    }
    this.props.handleSubmit(this.state.fields);
    this.setState({ success: true });
    this.setState({ fields: emptyFields });
  };

  // Update the list upon change in branch
  componentDidUpdate(prevProps) {
    try {
      if (this.props.login !== prevProps.login) {
        // this.props.history.push("/home");
        // instead of pushing history, do a full reload on login
        window.location = "/";
      }
    } catch (error) {
      logger.log(error);
    }
  }

  render() {
    const { username, password } = this.state.fields;

    const { errors } = this.state;

    return (
      <div>
        <Header content="Login" dividing color="blue"></Header>
        <br />
        <Form success onSubmit={this.handleSubmit}>
          <Form.Field required width={4}>
            <label>Username</label>
            <Form.Input
              placeholder="username or email or phone"
              name="username"
              value={username}
              onChange={this.handleChange}
              error={errors.username}
            />
          </Form.Field>
          <Form.Field required width={4}>
            <label>Password</label>
            <Form.Input
              placeholder="Password"
              name="password"
              type="password"
              value={password}
              onChange={this.handleChange}
              error={errors.password}
            />
          </Form.Field>
          <Form.Button
            content="Submit"
            primary
            type="submit"
            disabled={!username || !password}
          />
        </Form>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    login: state.entities.users.login,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    handleSubmit: (formData) => {
      console.log("FORMDATA", formData);
      dispatch(LoginUser(formData));
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(LoginForm);
