import React, { Component } from "react";
import { connect } from "react-redux";
import Joi from "joi-browser";
import { Form, Header } from "semantic-ui-react";
import { addBranch } from "../../store/branches";

class AddBranchForm extends Component {
  state = {
    fields: {
      name: "",
      code: "",
      address: "",
      country: "",
      state: "",
      city: "",
      pin: "",
      phone: "",
      email: "",
    },
    errors: {},
    success: false,
    error: false,
  };

  schema = {
    name: Joi.string().required().label("Branch Name"),
    code: Joi.string().required().label("Branch Code"),
    address: Joi.string(),
    country: Joi.string(),
    state: Joi.string(),
    city: Joi.string(),
    pin: Joi.number().required().label("Pin"),
    phone: Joi.number().required().label("Phone number"),
    email: Joi.string().required().email().label("Email ID"),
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

  handleChange = (e, { name, value }) => {
    e.preventDefault();
    const fields = { ...this.state.fields };
    fields[name] = value;
    this.setState({ fields });
  };

  handleSubmit = () => {
    const errors = this.validate();
    this.setState({ errors: errors || {} });
    if (errors) {
      this.setState({ error: true });
      return null;
    }
    const { fields } = this.state;
    this.props.handleSubmit(fields);
    this.setState({ success: true });
    const emptyFields = {
      name: "",
      code: "",
      address: "",
      country: "",
      state: "",
      city: "",
      pin: "",
      phone: "",
      email: "",
    };
    this.setState({ fields: emptyFields });
  };

  render() {
    const {
      name,
      code,
      address,
      country,
      state,
      city,
      pin,
      phone,
      email,
    } = this.state.fields;

    const { errors } = this.state;

    return (
      <div>
        <Header content="Add Branch" dividing color="blue"></Header>
        <br />
        <Form success onSubmit={this.handleSubmit}>
          <Form.Group>
            <Form.Field required width={10}>
              <label>Branch Name</label>

              <Form.Input
                placeholder="Name"
                name="name"
                value={name}
                onChange={this.handleChange}
                error={errors.name}
              />
            </Form.Field>
            <Form.Field required width={2}>
              <label>Branch Code</label>

              <Form.Input
                placeholder="Branch Code"
                name="code"
                value={code}
                onChange={this.handleChange}
                error={errors.code}
              />
            </Form.Field>
          </Form.Group>
          <Form.Field required width={12}>
            <label>Address</label>

            <Form.TextArea
              placeholder="Address"
              name="address"
              value={address}
              onChange={this.handleChange}
            />
          </Form.Field>
          <Form.Group>
            <Form.Input
              placeholder="Country"
              name="country"
              value={country}
              onChange={this.handleChange}
              width={3}
            />
            <Form.Input
              placeholder="State"
              name="state"
              value={state}
              onChange={this.handleChange}
              width={3}
            />
            <Form.Input
              placeholder="City"
              name="city"
              value={city}
              onChange={this.handleChange}
              width={3}
            />
            <Form.Input
              placeholder="Pin code"
              name="pin"
              value={pin}
              onChange={this.handleChange}
              width={2}
              error={errors.pin}
            />
          </Form.Group>
          <Form.Group>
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
          </Form.Group>
          <Form.Button
            content="Submit"
            primary
            type="submit"
            disabled={!name || !code || !phone || !email}
          />
          {/* 
          {this.state.success && <Message success header="Form Submitted!" />} */}
        </Form>
        {/* <strong>onChange:</strong>
        <pre>
          {JSON.stringify(
            {
              name,
              code,
              address,
              country,
              state,
              city,
              pin,
              phone,
              email,
            },
            null,
            2
          )}
        </pre> */}
      </div>
    );
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    handleSubmit: (formData) => {
      dispatch(addBranch(formData));
    },
  };
};

export default connect(null, mapDispatchToProps)(AddBranchForm);
