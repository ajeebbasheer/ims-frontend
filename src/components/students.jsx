import React, { Component } from "react";
import SearchBox from "./searchBox";
import logger from "../services/logService";
import _ from "lodash";
import { Header, Icon, Loader } from "semantic-ui-react";
import { paginate } from "../utils/paginate";
import PaginationItem from "./common/pagination";
import StudentsTable from "./helpers/studentsTable";
import { connect } from "react-redux";
import ReactTableItem from "./helpers/reactTableItem";

const data_demo = [
  { name: "ajeeb", place: "vettom", fees: 100 },
  { name: "kajal", place: "java cottage", fees: 300 },
  { name: "kajal", place: "java cottage", fees: 200 },
];

class Students extends Component {
  state = {
    students: this.props.students.list,
    currentPage: 1,
    pageSize: 12,
    searchQuery: "",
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
    const { currentBranch, currentBatch } = this.props;
    try {
      if (
        currentBranch !== prevProps.currentBranch ||
        currentBatch !== prevProps.currentBatch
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

  getPagedData = (students) => {
    const { pageSize, currentPage, sortColumn, searchQuery } = this.state;

    const allstudents = students;
    let filtered = allstudents;

    console.log(allstudents, filtered);
    if (searchQuery) {
      const filteredByName = allstudents.filter((m) =>
        m.firstName.toLowerCase().includes(searchQuery.toLowerCase())
      );

      filtered = filteredByName;
    }

    const sorted = _.orderBy(filtered, [sortColumn.path], [sortColumn.order]);

    const data = paginate(sorted, currentPage, pageSize);

    return { totalCount: filtered.length, data };
  };

  render() {
    const { students } = this.props;
    const { pageSize, sortColumn, searchQuery } = this.state;

    const { totalCount, data: studentsList } = this.getPagedData(
      this.state.students
    );

    // passing entire student object will cause write protected error when
    // updating in react-table. So pass only primitive data. Address and
    // batch are objects and avoid passing that to table.

    const studentTableList = [];
    for (let std of studentsList) {
      let { batch, address, ...tableData } = std;
      studentTableList.push(tableData);
    }

    if (!studentsList || studentsList.length === 0) {
      return <Loader active inline="centered" />;
    }

    return (
      <>
        <Header as="h2" dividing>
          <Icon name="student" />
          <Header.Content>Students</Header.Content>
        </Header>
        <StudentsTable data={studentTableList} />
        <PaginationItem
          itemsCount={totalCount}
          pageSize={pageSize}
          onPageChange={this.handlePageChange}
        />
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
