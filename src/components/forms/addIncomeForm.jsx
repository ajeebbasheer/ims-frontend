import React, { Component } from "react";
import { connect } from "react-redux";
import logger from "../../services/logService";
import Joi from "joi-browser";
import { Form, Header } from "semantic-ui-react";
import { addBranch } from "../../store/branches";
// import { loadStudents } from "../../store/students";

const emptyFields = {
  type: "",
  branch: "",
  batch: "",
  student: "",
  desc: "",
  date: "",
};

class AddIncomeForm extends Component {
  state = {
    fields: {
      branch: "",
      batch: "",
      student: "",
      desc: "",
      date: "",
    },
    students: null,
    errors: {},
    success: false,
    error: false,
  };

  schema = {
    type: Joi.string().required().label("Income Type"),
    branch: Joi.string().required().label("Branch"),
    batch: Joi.string().required().label("Batch"),
    student: Joi.string().required().label("Student"),
    desc: Joi.string().required().label("Description"),
    date: Joi.string().required().label("Date"),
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

  createStudentOptions = (students) => {
    const options = [];
    for (let student of students) {
      options.push({
        key: student._id,
        text: student.firstName + " " + student.lastName,
        value: student._id,
      });
    }
    return options;
  };

  createBatchOptions = (batches) => {
    const options = [];
    for (let batch of batches) {
      options.push({
        key: batch._id,
        text: batch.name,
        value: batch._id,
      });
    }
    return options;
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

    if (name === "batch") {
      this.setState({ students: this.props.students[value] });
    }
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

  componentDidMount = () => {
    this.setState({ branch: this.props.currentBranch._id });
  };

  // Update the list upon change in branch
  componentDidUpdate(prevProps) {
    try {
      if (this.props.currentBranch !== prevProps.currentBranch) {
        this.setState({ branch: this.props.currentBranch._id });
      }
    } catch (error) {
      console.log("[batches][componentDidUpdate]: Could not update batches");
      logger.log(error);
    }
  }
  render() {
    const { batch, student, date } = this.state.fields;

    const { students, errors } = this.state;
    const { batches, branches, currentBranch, title } = this.props;

    const branchOptions = this.createBranchOptions(branches);
    const batchOptions = this.createBatchOptions(batches[currentBranch._id]);

    let studentOptions = [];
    if (students) {
      studentOptions = this.createStudentOptions(students);
      console.log("STUDENTS:", students, studentOptions);
    }

    return (
      <div>
        <Header content={title} dividing color="blue"></Header>
        <br />
        <Form success onSubmit={this.handleSubmit}>
          <Form.Group>
            <Form.Field required>
              <label>Branch</label>
              <Form.Select
                options={branchOptions}
                placeholder="Choose Branch"
                name="branch"
                value={currentBranch._id}
                onChange={this.handleChange}
                error={errors.branch}
                disabled={true}
              />
            </Form.Field>

            <Form.Field required>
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
          </Form.Group>
          {students && (
            <Form.Field required>
              <label>Student</label>
              <Form.Select
                options={studentOptions}
                placeholder="Choose Student"
                name="student"
                value={student}
                onChange={this.handleChange}
                error={errors.student}
              />
            </Form.Field>
          )}
          <Form.Button
            content="Submit"
            primary
            type="submit"
            disabled={!student || !date}
          />
        </Form>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    currentBranch: state.entities.branches.currentBranch,
    branches: state.entities.branches.list,
    batches: state.entities.batches.itemsByBranch,
    students: state.entities.students.itemsByBatch,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    handleSubmit: (formData) => {
      dispatch(addBranch(formData));
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddIncomeForm);
