import React, { Component } from "react";
import { connect } from "react-redux";
import Joi from "joi-browser";
import { Form, Header } from "semantic-ui-react";
import { addBatch } from "../../store/batches";

const emptyFields = {
  name: "",
  code: "",
  branch: "",
  fee: "",
};

class AddBatchForm extends Component {
  state = {
    fields: {
      name: "",
      code: "",
      branch: "",
      fee: "",
    },
    errors: {},
    success: false,
    error: false,
  };

  schema = {
    name: Joi.string().required().label("Batch Name"),
    code: Joi.string().required().label("Batch Code"),
    branch: Joi.string().required().label("Branch"),
    fee: Joi.number().label("Batch Fee"),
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

  createOptions = (branches) => {
    const options = [];
    for (let branch of branches) {
      options.push({
        key: branch._id,
        text: branch.name,
        value: branch._id,
      });
    }
    console.log("OPTIONS", options);
    return options;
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
    this.setState({ fields: emptyFields });
  };

  render() {
    const { name, code, branch, fee } = this.state.fields;

    const { list, currentBranch } = this.props.branches;

    const options = this.createOptions(list);

    const { errors } = this.state;

    return (
      <div>
        <Header content="Add Batch" dividing color="blue"></Header>
        <br />
        <Form success onSubmit={this.handleSubmit}>
          <Form.Field required width={6}>
            <label>Batch Name</label>

            <Form.Input
              placeholder="Batch Name"
              name="name"
              value={name}
              onChange={this.handleChange}
              error={errors.name}
            />
          </Form.Field>
          <Form.Field required width={3}>
            <label>Batch Code</label>

            <Form.Input
              placeholder="Batch Code"
              name="code"
              value={code}
              onChange={this.handleChange}
              error={errors.code}
            />
          </Form.Field>
          <Form.Field required width={3}>
            <label>Branch</label>
            <Form.Select
              options={options}
              placeholder="Choose Branch"
              name="branch"
              value={currentBranch ? currentBranch._id : branch}
              onChange={this.handleChange}
              error={errors.branch}
              disabled={currentBranch ? true : false}
            />
          </Form.Field>
          <Form.Field required width={3}>
            <label>Batch Fee</label>

            <Form.Input
              placeholder="Batch Fee"
              name="fee"
              value={fee}
              onChange={this.handleChange}
              error={errors.fee}
            />
          </Form.Field>

          <Form.Button
            content="Submit"
            primary
            type="submit"
            disabled={!name || !code}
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
    branches: state.entities.branches,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    handleSubmit: (formData) => {
      dispatch(addBatch(formData));
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddBatchForm);
