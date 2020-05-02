import React, { Component } from "react";
import { connect } from "react-redux";
import Joi from "joi-browser";
import { Form, Header } from "semantic-ui-react";
import "react-semantic-ui-datepickers/dist/react-semantic-ui-datepickers.css";
import { registerUser } from "../../store/users";
import logger from "../../services/logService";

const emptyFields = {
  username: "",
  password: "",
  password_confirmation: "",
  email: "",
  phone: "",
  isAdmin: "",
  branchId: "",
  dateRegistered: "",
};

class RegisterForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fields: {
        username: "",
        password: "",
        password_confirmation: "",
        email: "",
        phone: "",
        isAdmin: "",
        branchId: "",
        dateRegistered: new Date(),
      },

      errors: {},
      success: false,
      error: false,
    };
  }

  schema = {
    username: Joi.string().required().label("Username"),
    password: Joi.string().min(3).max(15).required(),
    password_confirmation: Joi.any()
      .valid(Joi.ref("password"))
      .required()
      .options({ language: { any: { allowOnly: "must match password" } } }),
    email: Joi.string().required().email().label("Email ID"),
    phone: Joi.number().required().label("Phone number"),
    isAdmin: Joi.label("Is Admin"),
    branchId: Joi.string().label("branchId"),
    dateRegistered: Joi.label("dateRegistered"),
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
    const { password_confirmation, ...fields } = this.state.fields;
    this.props.handleSubmit(fields);
    this.setState({ success: true });
    this.setState({ fields: emptyFields });
  };

  // Update the list upon change in branch
  componentDidUpdate(prevProps) {
    try {
      if (this.props.registered !== prevProps.registered) {
        this.props.history.push("/login");
      }
    } catch (error) {
      logger.log(error);
    }
  }

  render() {
    const {
      username,
      password,
      email,
      phone,
      isAdmin,
      branchId,
      dateRegistered,
    } = this.state.fields;

    const { password_confirmation, errors } = this.state;
    const { branches } = this.props;

    const branchOptions = this.createBranchOptions(branches);

    return (
      <div>
        <Header content="Register" dividing color="blue"></Header>
        <br />
        <Form success onSubmit={this.handleSubmit}>
          <Form.Field required width={4}>
            <label>Username</label>
            <Form.Input
              placeholder="Username"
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
          <Form.Field required width={4}>
            <label>Confirm Password</label>
            <Form.Input
              placeholder="Confirm Password"
              name="password_confirmation"
              type="password"
              value={password_confirmation}
              onChange={this.handleChange}
              error={errors.password_confirmation}
            />
          </Form.Field>
          <Form.Field required width={4}>
            <label>Email</label>
            <Form.Input
              placeholder="Email"
              name="email"
              value={email}
              onChange={this.handleChange}
              error={errors.email}
            />
          </Form.Field>
          <Form.Field required width={4}>
            <label>Phone</label>
            <Form.Input
              placeholder="Phone"
              name="phone"
              value={phone}
              onChange={this.handleChange}
              error={errors.phone}
            />
          </Form.Field>
          <Form.Field width={4}>
            <label>Branch</label>
            <Form.Select
              options={branchOptions}
              placeholder="Choose Branch"
              name="branchId"
              value={branchId}
              onChange={this.handleChange}
              error={errors.branchId}
            />
          </Form.Field>
          <Form.Field width={4}>
            <Form.Checkbox
              label="Is Admin?"
              name="isAdmin"
              checked={isAdmin}
              onChange={this.handleCheckBox}
            />
          </Form.Field>

          <Form.Button
            content="Submit"
            primary
            type="submit"
            disabled={!username || !password || !email || !phone}
          />
        </Form>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    branches: state.entities.branches.list,
    registered: state.entities.users.registered,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    handleSubmit: (formData) => {
      console.log("FORMDATA", formData);
      dispatch(registerUser(formData));
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(RegisterForm);
