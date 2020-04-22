import React, { Component } from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import Table from "../common/table";
import { setCurrentBatch } from "../../store/batches";
import { loadStudents } from "../../store/students";

class BatchesTable extends Component {
  columns = [
    {
      path: "title",
      label: "Batch Code",
      content: (batch) => (
        <Link
          onClick={() => this.props.handleOnClick(batch)}
          // value={batch._id}
          to={{
            pathname: `/batches/${batch._id}`,
          }}
        >
          {batch.code}
        </Link>
      ),
    },

    { path: "name", label: "Batch Name" },
    { path: "fee", label: "Batch Fee" },
  ];

  render() {
    const { batches, onSort, sortColumn } = this.props;

    return (
      <Table
        columns={this.columns}
        data={batches}
        sortColumn={sortColumn}
        onSort={onSort}
      />
    );
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    handleOnClick: (batch) => {
      // User is already in a Batch. So get students only for that batch
      dispatch(setCurrentBatch({ batch: batch, set: true }));
    },
  };
};

export default connect(null, mapDispatchToProps)(BatchesTable);
