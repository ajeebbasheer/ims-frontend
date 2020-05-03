import React, { Component, useState } from "react";
import { connect } from "react-redux";
import logger from "../../services/logService";
import Joi from "joi-browser";
import { Form, Header, Progress, Message, Statistic } from "semantic-ui-react";
import { addIncome } from "../../store/accounts";
import SemanticDatepicker from "react-semantic-ui-datepickers";
import "react-semantic-ui-datepickers/dist/react-semantic-ui-datepickers.css";
// import { loadStudents } from "../../store/students";

const emptyFields = {
  type: "",
  branchId: "",
  batchId: "",
  amount: "",
  student: "",
  desc: "",
  date: "",
  incomeType: "",
};

const ProgressBar = ({ fees, feePaid }) => {
  const fee = Number(fees);
  if (fee === 0) return <Progress percent={0} indicating />;
  const perc = (Number(feePaid) / fee) * 100;

  if (perc < 40) return <Progress percent={perc} error indicating />;
  else if (perc >= 40 && perc < 80)
    return <Progress percent={perc} warning indicating size="big" />;
  else return <Progress percent={perc} success indicating size="big" />;
};

class AddIncomeForm extends Component {
  constructor(props) {
    // Because of the nature of the constructor, right out of the gate the this.props object
    // is not available and can lead to bugs. This constructor would throw an error. nstead,
    // we take a props value from the constructor() and pass it to the super() method. When
    // you call the super() method, it calls the constructor of the parent class which in the
    // case of a React component is React.Component.
    super(props);
    this.state = {
      fields: {
        branchId: props.currentBranch._id,
        batchId: "",
        student: "",
        amount: "",
        desc: "",
        date: "",
        incomeType: "",
      },
      students: null,
      fees: null,
      feePaid: null,
      feesPending: null,
      errors: {},
      success: false,
      error: false,
    };

    console.log(this.props);
  }

  schema = {
    type: Joi.string().label("Income Type"),
    branchId: Joi.label("Branch"),
    incomeType: Joi.string().required().label("Income Type"),
    batchId: Joi.label("Batch"),
    student: Joi.label("Student"),
    desc: Joi.label("Description"),
    date: Joi.string().required().label("Date"),
    amount: Joi.label("Amount"),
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

  createIncomeTypeOptions = (types) => {
    const options = [];
    for (let typ of types) {
      options.push({
        key: typ._id,
        text: typ.name,
        value: typ.name,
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

    if (name === "batchId") {
      this.setState({ students: this.props.students[value] });
    } else if (name === "student") {
      const selectedStudent = this.state.students.find((s) => s._id === value);
      const { fees, feePaid } = selectedStudent;
      this.setState({ fees, feePaid, feesPending: fees - feePaid });
    } else if (name === "amount") {
      // console.log(value);
      // const feePaid = this.state.feePaid + Number(value);
      // const feesPending = this.state.fee - Number(value);
      // this.setState({ feePaid, feesPending });
    }
  };

  handleDateChange = (e, { name, value }) => {
    console.log("VALUE", name, value);
    // e.preventDefault();
    const fields = { ...this.state.fields };
    try {
      fields[name] = value.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch (err) {}
    // console.log("TIME", value.toLocaleTimeString("en-GB"));
    // console.log("FIELDS", fields, new Date(fields[name]));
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
    const { fields } = this.state;
    this.props.handleSubmit(fields);
    this.setState({ success: true });
    this.setState({ fields: emptyFields });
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
    const {
      branchId,
      incomeType,
      batchId,
      student,
      date,
      amount,
      desc,
    } = this.state.fields;

    const { students, fees, feePaid, errors } = this.state;
    const { batches, branches, currentBranch, incomeTypes, title } = this.props;

    const branchOptions = this.createBranchOptions(branches);
    const batchOptions = this.createBatchOptions(batches[currentBranch._id]);
    const typeOptions = this.createIncomeTypeOptions(incomeTypes);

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
              <label>Income Type</label>
              <Form.Select
                options={typeOptions}
                placeholder="Choose Income Type"
                name="incomeType"
                value={incomeType}
                onChange={this.handleChange}
                error={errors.incomeType}
              />
            </Form.Field>

            <Form.Field>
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

            <Form.Field>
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
            {students && (
              <Form.Field width={6}>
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
          </Form.Group>

          {fees && (
            <>
              <Statistic.Group size="mini">
                <Statistic color="yellow" floated="right">
                  <Statistic.Value>{fees}</Statistic.Value>
                  <Statistic.Label>FEES</Statistic.Label>
                </Statistic>
                <Statistic color="green" floated="right">
                  <Statistic.Value>{feePaid}</Statistic.Value>
                  <Statistic.Label>PAID</Statistic.Label>
                </Statistic>
                <Statistic color="red" floated="right">
                  <Statistic.Value>{fees - feePaid}</Statistic.Value>
                  <Statistic.Label>PENDING</Statistic.Label>
                </Statistic>
              </Statistic.Group>

              <ProgressBar fees={fees} feePaid={feePaid} />
            </>
          )}
          <Form.Group>
            <Form.Field required>
              <label>Date</label>
              <SemanticDatepicker
                onChange={this.handleDateChange}
                name="date"
                format="DD-MM-YYYY"
              />
            </Form.Field>
            <Form.Field width={8}>
              <label>Comments</label>

              <Form.Input
                placeholder="comments"
                name="desc"
                value={desc}
                onChange={this.handleChange}
                error={errors.desc}
              />
            </Form.Field>
          </Form.Group>
          <Form.Group>
            <Form.Field required width={4}>
              <label>Amount</label>

              <Form.Input
                placeholder="Amount"
                name="amount"
                value={amount}
                onChange={this.handleChange}
                error={errors.amount}
              />
            </Form.Field>
          </Form.Group>

          <Form.Field></Form.Field>
          <Form.Button
            content="Submit"
            primary
            type="submit"
            disabled={!date}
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
    incomeTypes: state.entities.accounts.incomeTypes,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    handleSubmit: (formData) => {
      console.log("FORMDATA", formData);
      dispatch(addIncome(formData));
      // window.location = "/accounts";
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddIncomeForm);
