import React, { Component } from "react";
import { Button, Select } from "semantic-ui-react";
import { connect } from "react-redux";
import { updateStudent } from "../../store/students";
import { addIncome } from "../../store/accounts";
import ReactTable from "react-table-6";
import "react-table-6/react-table.css";

const cellWidth = 100;

class StudentsTable extends Component {
  constructor(props) {
    super();
    this.state = {
      data: props.data,

      editRows: {
        0: false,
        1: false,
        2: false,
        3: false,
        4: false,
        5: false,
        6: false,
      },
    };
    // this.renderEditable = this.renderEditable.bind(this);
  }

  state = {};

  createBatchOptions = () => {
    const batchOptions = [];
    for (let batch of this.props.batches[this.props.currentBranch._id]) {
      batchOptions.push({
        key: batch._id,
        text: batch.name,
        value: batch._id,
      });
    }

    return batchOptions;
  };

  renderEditable = (cellInfo) => {
    // console.log("HII", cellInfo.original, cellInfo.index, this.state.editRows);
    const editable = this.isEditable(cellInfo.index);
    const cellColor = editable ? "#8ED1FC" : "white";

    return (
      <div
        style={{ backgroundColor: cellColor }}
        contentEditable={editable}
        suppressContentEditableWarning={editable}
        onBlur={(e) => {
          const data = [...this.state.data];
          data[cellInfo.index][cellInfo.column.id] = e.target.innerHTML;
          this.setState({ data: data });
        }}
        dangerouslySetInnerHTML={{
          __html: this.state.data[cellInfo.index][cellInfo.column.id],
        }}
      />
    );
  };

  // componentDidUpdate(prevState) {
  //   if (prevState.editRows !== this.state.editRows) {
  //     this.renderEditable = this.renderEditable.bind(this);
  //   }
  // }

  cancelEdit = (cellInfo) => {
    const editRows = { ...this.state.editRows };
    editRows[cellInfo.index] = false;
    this.setState({ editRows });
    this.renderEditable(cellInfo);
  };

  editRow = (cellInfo) => {
    const editRows = { ...this.state.editRows };
    if (this.isEditable(cellInfo.index)) {
      editRows[cellInfo.index] = false;
      this.setState({ editRows });
      this.renderEditable(cellInfo);
      this.props.handleUpdate(cellInfo.original);
    } else {
      editRows[cellInfo.index] = true;
      this.setState({ editRows });
      this.renderEditable(cellInfo);
    }
  };

  isEditable = (index) => {
    const { editRows } = this.state;
    return index in editRows ? editRows[index] : false;
  };

  render() {
    const { data } = this.props;

    console.log("INPUT-DATA", data);

    // passing entire student object will cause write protected error when
    // updating in react-table. So pass only primitive data. Address and
    // batch are objects and avoid passing that to table.

    const studentTableList = [];
    for (let std of data) {
      let { batch, address, ...tableData } = std;
      studentTableList.push(tableData);
    }

    console.log("studentTableList", studentTableList);

    const columns = [
      {
        Header: "First Name",
        accessor: "firstName",
        filterable: true,
        Cell: this.renderEditable,
      },
      {
        Header: "Last Name",
        accessor: "lastName",
        filterable: true,
        Cell: this.renderEditable,
      },
      {
        Header: "Batch",
        accessor: "batchName",
        filterable: true,

        filterMethod: (filter, row) => {
          if (filter.value === "all") {
            return true;
          } else {
            return row[filter.id] === filter.value;
          }
        },
        Filter: ({ filter, onChange }) => (
          <select
            onChange={(event) => onChange(event.target.value)}
            style={{ width: "100%" }}
            value={filter ? filter.value : "all"}
          >
            <option value="all">Show All</option>
            {this.props.batches[this.props.currentBranch._id].map((branch) => (
              <option value={branch.name}>{branch.name}</option>
            ))}
          </select>
        ),
      },

      {
        Header: "Fees",
        accessor: "fees",
        filterable: true,
        width: 100,
        Cell: this.renderEditable,
      },
      {
        Header: "Fee Paid",
        accessor: "feePaid",
        filterable: true,
        width: 100,
        // Cell: this.renderEditable,
      },
      {
        Header: "Phone",
        accessor: "phone",
        filterable: true,
        Cell: this.renderEditable,
      },
      {
        Header: "Email",
        accessor: "email",
        filterable: true,
        Cell: this.renderEditable,
      },

      {
        id: "editUpdate",
        accessor: "edit",
        Cell: (cellInfo) => (
          <>
            {this.isEditable(cellInfo.index) && (
              <Button
                onClick={() => this.cancelEdit(cellInfo)}
                content="X"
                size="mini"
                color="blue"
              />
            )}
            <Button
              onClick={() => this.editRow(cellInfo)}
              content={this.isEditable(cellInfo.index) ? "Update" : "Edit"}
              size="mini"
              color={this.isEditable(cellInfo.index) ? "red" : "grey"}
            />
          </>
        ),
      },
    ];

    return (
      <ReactTable
        data={studentTableList}
        columns={columns}
        width={cellWidth}
        pageSizeOptions={[5, 6, 7, 8, 9, 10, 15, 20, 25, 50]}
        defaultPageSize={8}
        className="-striped -highlight"
        // style={{
        //   fontSize: "11px",
        //   color: "white",
        //   // fontWeight: "bold",
        //   background: "teal",
        // }}
        // className="ReactTable"
        // getTrProps={this.highlightRow}
      />
    );
  }
}
const mapStateToProps = (state) => {
  return {
    currentBranch: state.entities.branches.currentBranch,
    batches: state.entities.batches.itemsByBranch,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    handleUpdate: (formData) => {
      const { _id, ...fields } = formData;
      const updateInput = {
        collection: "students",
        identifier: { _id: _id },
        values: fields,
      };
      console.log("FORMDATA", updateInput);
      dispatch(updateStudent(updateInput));
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(StudentsTable);
