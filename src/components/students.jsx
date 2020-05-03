import React, { Component } from "react";
import SearchBox from "./searchBox";
import logger from "../services/logService";
import _ from "lodash";
import {
  Header,
  Icon,
  Message,
  Button,
  Grid,
  Segment,
} from "semantic-ui-react";
import { paginate } from "../utils/paginate";
import { Link } from "react-router-dom";
import PaginationItem from "./common/pagination";
import StudentsTable from "./helpers/studentsTable";
import { connect } from "react-redux";
import ReactTableItem from "./helpers/reactTableItem";
import AddStudentForm from "./forms/addStudentForm";

class Students extends Component {
  state = {
    students: this.props.students.list,
    currentPage: 1,
    pageSize: 12,
    searchQuery: "",
    showAddForm: false,
    sortColumn: { path: "title", order: "asc" },
  };

  updateStudentList = () => {
    const { currentBranch, currentBatch, students } = this.props;
    console.log("MOUNT", currentBatch, currentBranch);
    let student_list = students.list;
    if (currentBatch !== "ALL") {
      console.log("MOUNT", currentBatch);
      student_list = students.itemsByBatch[currentBatch._id];
    } else if (currentBranch !== "ALL") {
      console.log("fewerq", currentBranch);
      student_list = students.itemsByBranch[currentBranch._id];
    }

    this.setState({ students: student_list });
  };

  componentDidMount = () => {
    this.updateStudentList();
  };

  // Update the list upon change in branch
  componentDidUpdate(prevProps) {
    const { currentBranch, currentBatch, students } = this.props;
    try {
      if (
        currentBranch !== prevProps.currentBranch ||
        currentBatch !== prevProps.currentBatch ||
        students !== prevProps.students
      ) {
        this.updateStudentList();
      }
    } catch (error) {
      console.log("[students][componentDidUpdate]: Could not update students");
      logger.log(error);
    }
  }

  handleSearch = (query) => {
    this.setState({ searchQuery: query, currentPage: 1 });
  };

  handleSort = (sortColumn) => {
    this.setState({ sortColumn });
  };

  handlePageChange = (event, data) => {
    console.log(data);
    this.setState({ currentPage: data.activePage });
  };

  renderHeader = () => {
    return (
      <Header as="h2" dividing>
        <div>
          <Icon name="student" />
          <Header.Content> Students</Header.Content>
          {!this.state.showAddForm && (
            <Button
              content="Add New Student"
              primary
              size="mini"
              floated="right"
              onClick={() => {
                this.setState({ showAddForm: true });
              }}
            />
          )}
          {this.state.showAddForm && (
            <Button
              content="Hide Form"
              color="teal"
              size="mini"
              floated="right"
              onClick={() => {
                this.setState({ showAddForm: false });
              }}
            />
          )}
        </div>
      </Header>
    );
  };

  render() {
    const { students } = this.props;
    const { pageSize, sortColumn, searchQuery } = this.state;

    const studentsList = this.props.students.list;
    const totalCount = studentsList.length;

    console.log("ACTUAL STD LIST", this.props.students.list);

    // // passing entire student object will cause write protected error when
    // // updating in react-table. So pass only primitive data. Address and
    // // batch are objects and avoid passing that to table.

    // const studentTableList = [];
    // for (let std of studentsList) {
    //   let { batch, address, ...tableData } = std;
    //   tableData["batch"] = batch.name;
    //   studentTableList.push(tableData);
    // }

    if (!studentsList || studentsList.length === 0) {
      return (
        <>
          {this.renderHeader()}
          {this.state.showAddForm && (
            <Grid padded={true} columns="two">
              <Grid.Column width={6}>
                <Message info>
                  <Message.Header>No Students Found</Message.Header>
                </Message>
              </Grid.Column>
              <Grid.Column width={10}>
                <AddStudentForm />
              </Grid.Column>
            </Grid>
          )}
          {!this.state.showAddForm && (
            <Message info>
              <Message.Header>No Students Found</Message.Header>
            </Message>
          )}
        </>
      );
    }

    return (
      <>
        {this.renderHeader()}
        {this.state.showAddForm && (
          <Grid padded={true} columns="two">
            <Grid.Column width={6}>
              <StudentsTable data={studentsList} tableWidth={20} />
            </Grid.Column>
            <Grid.Column width={10}>
              <Segment>
                <AddStudentForm />
              </Segment>
            </Grid.Column>
          </Grid>
        )}

        {!this.state.showAddForm && (
          <>
            <StudentsTable data={studentsList} />
          </>
        )}
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    currentBranch: state.entities.branches.currentBranch,
    currentBatch: state.entities.batches.currentBatch,
    students: state.entities.students,
  };
};

export default connect(mapStateToProps, null)(Students);
