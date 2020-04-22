import React, { Component } from "react";
import { connect } from "react-redux";
import Joi from "joi-browser";
import { Form, Header } from "semantic-ui-react";
import { addIncExpType } from "../../store/accounts";

const emptyFields = {
  name: "",
  code: "",
  branch: "",
  fee: "",
};

const options = [
  { key: 1, text: "Income Type", value: "INC" },
  { key: 2, text: "Expense Type", value: "EXP" },
];

class AddTypeForm extends Component {
  state = {
    fields: {
      type: "INC",
      name: "",
      tag: "",
    },
    errors: {},
    success: false,
    error: false,
  };

  schema = {
    type: Joi.string().required().label("Type"),
    name: Joi.string().required().label("Name"),
    tag: Joi.string().label("Tag"),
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
    this.setState({ fields: emptyFields });
  };

  render() {
    const { type, name, tag } = this.state.fields;

    const { errors } = this.state;

    return (
      <div>
        <Header
          content="Add Income/Expense Type"
          dividing
          color="blue"
        ></Header>
        <br />
        <Form success onSubmit={this.handleSubmit}>
          <Form.Field required width={3}>
            <label>Type</label>
            <Form.Select
              options={options}
              placeholder="Choose Type"
              name="type"
              value={type}
              onChange={this.handleChange}
              error={errors.branch}
            />
          </Form.Field>
          <Form.Field required width={6}>
            <label>Name</label>

            <Form.Input
              placeholder="Name"
              name="name"
              value={name}
              onChange={this.handleChange}
              error={errors.name}
            />
          </Form.Field>
          <Form.Field required width={3}>
            <label>Tag</label>
            <Form.Input
              placeholder="Tag"
              name="tag"
              value={tag}
              onChange={this.handleChange}
              error={errors.code}
            />
          </Form.Field>
          <Form.Button
            content="Submit"
            primary
            type="submit"
            disabled={!name}
          />
          {/* 
          {this.state.success && <Message success header="Form Submitted!" />} */}
        </Form>
      </div>
    );
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    handleSubmit: (formData) => {
      dispatch(addIncExpType(formData));
    },
  };
};

export default connect(null, mapDispatchToProps)(AddTypeForm);
