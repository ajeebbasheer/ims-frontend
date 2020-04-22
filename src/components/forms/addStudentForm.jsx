import React, { Component } from "react";
import { connect } from "react-redux";
import { addStudent } from "../../store/students";
import Joi from "joi-browser";
import { Form, Header } from "semantic-ui-react";

const emptyFields = {
  firstName: "",
  lastName: "",
  feePaid: 0,
  branch: "",
  batch: "",
  address: "",
  country: "",
  state: "",
  city: "",
  pin: "",
  phone: "",
  email: "",
};

class AddStudentForm extends Component {
  state = {
    fields: {
      firstName: "",
      lastName: "",
      feePaid: 0,
      branch: this.props.currentBranch._id,
      batch: this.props.match.params.batch,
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
    firstName: Joi.string().required().label("First Name"),
    lastName: Joi.string().required().label("Last Name"),
    branch: Joi.string().required().label("Branch"),
    batch: Joi.string().required().label("Batch"),
    feePaid: Joi.number().label("Fee Paid"),
    address: Joi.string(),
    country: Joi.string(),
    state: Joi.string(),
    city: Joi.string(),
    pin: Joi.number().label("Pin"),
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

  createBranchOptions = (branches) => {
    const branchOptions = [];

    for (let branch of branches) {
      branchOptions.push({
        key: branch._id,
        text: branch.name,
        value: branch._id,
      });
    }

    return branchOptions;
  };

  createBatchOptions = (batches) => {
    const batchOptions = [];
    for (let batch of batches) {
      batchOptions.push({
        key: batch._id,
        text: batch.name,
        value: batch._id,
      });
    }

    return batchOptions;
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
    console.log("FIELDS", fields);

    this.props.handleSubmit(fields);
    this.setState({ success: true });
    this.setState({ fields: emptyFields });
  };

  componentDidMount() {
    this.setState({ branch: this.props.currentBranch._id });
  }
  render() {
    const {
      firstName,
      lastName,
      branch,
      batch,
      feePaid,
      address,
      country,
      state,
      city,
      pin,
      phone,
      email,
    } = this.state.fields;

    const { branches, currentBranch, batches } = this.props;
    const batchList = batches[currentBranch._id];
    const branchOptions = this.createBranchOptions(branches);
    const batchOptions = this.createBatchOptions(batchList);

    const { errors } = this.state;
    return (
      <div>
        <Header content="Add Student" dividing color="blue"></Header>
        <br />
        <Form success onSubmit={this.handleSubmit}>
          <Form.Group>
            <Form.Field required width={4}>
              <label>First Name</label>

              <Form.Input
                placeholder="First Name"
                name="firstName"
                value={firstName}
                onChange={this.handleChange}
                error={errors.firstName}
              />
            </Form.Field>
            <Form.Field required width={4}>
              <label>Last Name</label>

              <Form.Input
                placeholder="Last Name"
                name="lastName"
                value={lastName}
                onChange={this.handleChange}
                error={errors.lastName}
              />
            </Form.Field>
          </Form.Group>
          <Form.Field required width={3}>
            <label>Branch</label>
            <Form.Select
              options={branchOptions}
              placeholder="Choose Branch"
              name="branch"
              value={branch}
              onChange={this.handleChange}
              error={errors.branch}
              disabled={true}
            />
          </Form.Field>
          <Form.Field required width={3}>
            <label>Batch</label>
            <Form.Select
              options={batchOptions}
              placeholder="Choose Batch"
              name="batch"
              value={batch}
              onChange={this.handleChange}
              error={errors.batch}
            />
          </Form.Field>
          <Form.Field required width={3}>
            <label>Fee Paid</label>

            <Form.Input
              placeholder="Fee Paid"
              name="feePaid"
              value={feePaid}
              onChange={this.handleChange}
              error={errors.feePaid}
            />
          </Form.Field>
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
            disabled={!firstName || !lastName || !batch}
          />
          {/* 
          {this.state.success && <Message success header="Form Submitted!" />} */}
        </Form>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    branches: state.entities.branches.list,
    currentBranch: state.entities.branches.currentBranch,
    batches: state.entities.batches.itemsByBranch,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    handleSubmit: (formData) => {
      dispatch(addStudent(formData));
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddStudentForm);
