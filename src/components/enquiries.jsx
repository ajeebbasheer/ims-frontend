import React, { Component } from "react";
import logger from "../services/logService";
import _ from "lodash";
import { Header, Icon, Grid, Button, Message } from "semantic-ui-react";
import { paginate } from "../utils/paginate";
import { Link } from "react-router-dom";
import PaginationItem from "./common/pagination";
import EnquiriesTable from "./helpers/enquiriesTable";
import AddEnquiryForm from "./forms/addEnquiryForm";
import { connect } from "react-redux";

class Enquiries extends Component {
  state = {
    enquiries: this.props.enquiries.list,
    currentPage: 1,
    pageSize: 12,
    searchQuery: "",
    showAddForm: false,
    sortColumn: { path: "title", order: "asc" },
  };

  updateEnquiryList = () => {
    const { currentBranch, currentBatch, enquiries } = this.props;
    console.log("MOUNT", currentBatch, currentBranch);
    let enquiries_list = enquiries.list;

    if (enquiries_list.length === 0) {
      this.setState({ enquiries: [] });
    } else {
      if (currentBatch !== "ALL") {
        console.log("MOUNT", currentBatch);
        enquiries_list = enquiries.itemsByBatch[currentBatch._id];
      } else if (currentBranch !== "ALL") {
        console.log("fewerq", currentBranch);
        enquiries_list = enquiries.itemsByBranch[currentBranch._id];
      }

      this.setState({ enquiries: enquiries_list });
    }
  };

  componentDidMount = () => {
    this.updateEnquiryList();
  };

  // Update the list upon change in branch
  componentDidUpdate(prevProps) {
    const { currentBranch, currentBatch } = this.props;
    try {
      if (
        currentBranch !== prevProps.currentBranch ||
        currentBatch !== prevProps.currentBatch
      ) {
        this.updateEnquiryList();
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

    const allEnquiries = students;
    let filtered = allEnquiries;

    console.log(allEnquiries, filtered);
    if (searchQuery) {
      const filteredByName = allEnquiries.filter((m) =>
        m.firstName.toLowerCase().includes(searchQuery.toLowerCase())
      );

      filtered = filteredByName;
    }

    const sorted = _.orderBy(filtered, [sortColumn.path], [sortColumn.order]);

    const data = paginate(sorted, currentPage, pageSize);

    return { totalCount: filtered ? filtered.length : 0, data };
  };

  renderHeader = () => {
    return (
      <Header as="h2" dividing>
        <div>
          <Icon name="phone" />
          <Header.Content> Enquiries</Header.Content>
          {!this.state.showAddForm && (
            <Button
              content="Add New Enquiry"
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
    const { enquiries } = this.props;
    const { pageSize, sortColumn, searchQuery } = this.state;

    const { totalCount, data: enquiryList } = this.getPagedData(
      this.state.enquiries
    );

    // passing entire student object will cause write protected error when
    // updating in react-table. So pass only primitive data. Address and
    // batch are objects and avoid passing that to table.

    const enquiryTableList = [];
    for (let std of enquiryList) {
      let { batch, address, ...tableData } = std;
      tableData["batch"] = batch.name;
      enquiryTableList.push(tableData);
    }

    if (!enquiryList || enquiryList.length === 0) {
      return (
        <>
          {this.renderHeader()}
          {this.state.showAddForm && (
            <Grid padded={true} columns="two">
              <Grid.Column width={6}>
                <Message info>
                  <Message.Header>No Enquiries Found</Message.Header>
                </Message>
              </Grid.Column>
              <Grid.Column width={10}>
                <AddEnquiryForm />
              </Grid.Column>
            </Grid>
          )}
          {!this.state.showAddForm && (
            <Message info>
              <Message.Header>No Enquiries Found</Message.Header>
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
              <>
                <EnquiriesTable data={enquiryTableList} />
              </>
            </Grid.Column>
            <Grid.Column width={10}>
              <AddEnquiryForm />
            </Grid.Column>
          </Grid>
        )}
        {!this.state.showAddForm && (
          <>
            <EnquiriesTable data={enquiryTableList} />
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
    enquiries: state.entities.enquiries,
  };
};

export default connect(mapStateToProps, null)(Enquiries);
