import React, { Component } from "react";
import SearchBox from "./searchBox";
import logger from "../services/logService";
import _ from "lodash";
import { Header, Message, Icon } from "semantic-ui-react";
import { paginate } from "../utils/paginate";
import PaginationItem from "./common/pagination";
import BatchesTable from "./helpers/batchesTable";
import { Link } from "react-router-dom";
import { connect } from "react-redux";

class Batches extends Component {
  state = {
    batches: [],
    currentPage: 1,
    pageSize: 12,
    searchQuery: "",
    sortColumn: { path: "title", order: "asc" },
  };

  componentDidMount() {
    try {
      const { currentBranch, batches } = this.props;
      this.setState({
        batches: batches[currentBranch._id],
      });
    } catch (error) {
      console.log("[batches][componentDidMount]: Could not initialize batches");
      logger.log(error);
    }
  }

  // Update the list upon change in branch
  componentDidUpdate(prevProps) {
    try {
      if (this.props.currentBranch !== prevProps.currentBranch) {
        const { currentBranch, batches } = this.props;
        this.setState({
          batches: batches[currentBranch._id],
        });
      }
    } catch (error) {
      console.log("[batches][componentDidUpdate]: Could not update batches");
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

  getPagedData = () => {
    const {
      pageSize,
      currentPage,
      sortColumn,
      searchQuery,
      batches: allBatches,
    } = this.state;

    let filtered = allBatches;

    if (searchQuery) {
      const filteredByName = allBatches.filter((m) =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      filtered = filteredByName;
    }

    const sorted = _.orderBy(filtered, [sortColumn.path], [sortColumn.order]);

    const data = paginate(sorted, currentPage, pageSize);

    return { totalCount: filtered.length, data };
  };

  render() {
    const { length: count } = this.props.batches;
    const { pageSize, sortColumn, searchQuery } = this.state;

    if (count === 0)
      return (
        <Message info>
          <Message.Header>There are no batches in the database.</Message.Header>
          <p>
            Go to <Link to="/home">Dashboard</Link>
          </p>
        </Message>
      );
    const { totalCount, data: batches } = this.getPagedData();

    return (
      <>
        <Header as="h2" dividing>
          <Icon name="th" />
          <Header.Content>Batches</Header.Content>
        </Header>
        <SearchBox value={searchQuery} onChange={this.handleSearch} />
        <BatchesTable
          batches={batches}
          sortColumn={sortColumn}
          onSort={this.handleSort}
        />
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
    batches: state.entities.batches.itemsByBranch,
  };
};

export default connect(mapStateToProps)(Batches);
