import React, { Component } from "react";
import { connect } from "react-redux";
import { addEnquiry } from "../../store/enquiries";
import Joi from "joi-browser";
import { Form, Header } from "semantic-ui-react";

const emptyFields = {
  firstName: "",
  lastName: "",
  feePaid: 0,
  branchId: "",
  batchId: "",
  address: "",
  country: "",
  state: "",
  city: "",
  pin: "",
  phone: "",
  email: "",
};

class AddEnquiryForm extends Component {
  state = {
    fields: {
      firstName: "",
      lastName: "",
      feePaid: 0,
      branchId: this.props.currentBranch._id,
      batchId: "",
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
    branchId: Joi.string().required().label("Branch"),
    batchId: Joi.string().required().label("Batch"),
    feePaid: Joi.label("Fee Paid"),
    address: Joi.label("Address"),
    country: Joi.label("Country"),
    state: Joi.label("State"),
    city: Joi.label("City"),
    pin: Joi.label("Pin"),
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
      console.log(errors);
      this.setState({ error: true });
      return null;
    }
    const { fields } = this.state;
    console.log("FIELDS", fields);

    this.props.handleSubmit(fields);
    this.setState({ success: true });
    this.setState({ fields: emptyFields });
    // this.props.history.push("/enquiries");
  };

  componentDidMount() {
    this.setState({ branch: this.props.currentBranch._id });
  }
  render() {
    const {
      firstName,
      lastName,
      branchId,
      batchId,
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
        <Header content="Add Enquiry" dividing color="blue"></Header>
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
              name="branchId"
              value={branchId}
              onChange={this.handleChange}
              error={errors.branchId}
              disabled={true}
            />
          </Form.Field>
          <Form.Field required width={3}>
            <label>Batch</label>
            <Form.Select
              options={batchOptions}
              placeholder="Choose Batch"
              name="batchId"
              value={batchId}
              onChange={this.handleChange}
              error={errors.batchId}
            />
          </Form.Field>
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
            disabled={!firstName || !lastName || !batchId}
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
      dispatch(addEnquiry(formData));
      // window.location = "/enquiries";
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddEnquiryForm);
