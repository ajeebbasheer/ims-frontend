import React, { Component } from "react";
import { Button, Label } from "semantic-ui-react";
import { connect } from "react-redux";
import { addStudent } from "../../store/students";
import { updateEnquiry } from "../../store/enquiries";
import ReactTable from "react-table-6";
import "react-table-6/react-table.css";

const cellWidth = 100;

class EnquiriesTable extends Component {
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

  renderEditable = (cellInfo) => {
    // console.log("HII", cellInfo.original, cellInfo.index, this.state.editRows);
    const editable = this.isEditable(cellInfo.index);
    const cellColor = editable ? "#8ED1FC" : "";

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

  componentDidUpdate(prevProps) {
    if (prevProps.data !== this.props.data) {
      console.log("Hit this place");
      this.setState({ data: this.props.data });
    }
  }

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
    const { data } = this.state;

    console.log("DATA", data);
    // passing entire student object will cause write protected error when
    // updating in react-table. So pass only primitive data. Address and
    // batch are objects and avoid passing that to table.

    const enquiryTableList = [];
    for (let std of data) {
      let { batch, address, ...tableData } = std;
      enquiryTableList.push(tableData);
    }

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
        Cell: this.renderEditable,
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
        Header: "Status",
        accessor: "joined",
        Cell: (cellInfo) => (
          <>
            {cellInfo.original.joined && (
              <Label as="a" color="green" tag size="mini" pointing="right">
                joined
              </Label>
            )}
            {!cellInfo.original.joined && (
              <Label as="a" color="red" tag size="mini" pointing="right">
                not joined
              </Label>
            )}
          </>
        ),
      },
      {
        id: "joined",
        accessor: "joined",
        Cell: (cellInfo) => (
          <>
            {!cellInfo.original.joined && (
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
                  content={
                    this.isEditable(cellInfo.index) ? "Confirm" : "Join?"
                  }
                  size="mini"
                  color={this.isEditable(cellInfo.index) ? "red" : "blue"}
                />
              </>
            )}
          </>
        ),
        filterable: true,
        filterMethod: (filter, row) => {
          if (filter.value === "all") {
            return true;
          }
          if (filter.value === "true") {
            return row[filter.id] >= 21;
          }
          return row[filter.id] < 21;
        },
        Filter: ({ filter, onChange }) => (
          <select
            onChange={(event) => onChange(event.target.value)}
            style={{ width: "100%" }}
            value={filter ? filter.value : "all"}
          >
            <option value="all">Show All</option>
            <option value="true">few</option>
            <option value="false">less</option>
          </select>
        ),
      },
    ];

    return (
      <ReactTable
        data={enquiryTableList}
        columns={columns}
        width={cellWidth}
        pageSizeOptions={[5, 6, 7, 8, 9, 10, 15, 20, 25, 50]}
        defaultPageSize={8}
        className="-striped -highlight"
        getTrProps={(state, rowInfo, column) => {
          return {
            style: {
              background: rowInfo
                ? rowInfo.original.joined
                  ? "#7BDCB5"
                  : "#F8E71C"
                : "white",
            },
          };
        }}
        style={{
          fontSize: "12px",
          fontWeight: "bold",
        }}
      />
    );
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    handleUpdate: (formData) => {
      const { _id, joined, batch, ...fields } = formData;
      const UpsertData = {
        collection: "enquiries",
        identifier: { _id: _id },
        values: { joined: true },
      };
      console.log("FORMDATA", UpsertData, fields);
      dispatch(addStudent(formData));
      dispatch(updateEnquiry(UpsertData));
    },
  };
};

export default connect(null, mapDispatchToProps)(EnquiriesTable);
