import React, { Component } from "react";
import { connect } from "react-redux";
import ReactTable from "react-table-6";
import "react-table-6/react-table.css";

const cellWidth = 100;

class AccountsTable extends Component {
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

  //   renderEditable = (cellInfo) => {
  //     // console.log("HII", cellInfo.original, cellInfo.index, this.state.editRows);
  //     const editable = this.isEditable(cellInfo.index);
  //     const cellColor = editable ? "#8ED1FC" : "white";

  //     return (
  //       <div
  //         style={{ backgroundColor: cellColor }}
  //         contentEditable={editable}
  //         suppressContentEditableWarning={editable}
  //         onBlur={(e) => {
  //           const data = [...this.state.data];
  //           data[cellInfo.index][cellInfo.column.id] = e.target.innerHTML;
  //           this.setState({ data: data });
  //         }}
  //         dangerouslySetInnerHTML={{
  //           __html: this.state.data[cellInfo.index][cellInfo.column.id],
  //         }}
  //       />
  //     );
  //   };

  //   // componentDidUpdate(prevState) {
  //   //   if (prevState.editRows !== this.state.editRows) {
  //   //     this.renderEditable = this.renderEditable.bind(this);
  //   //   }
  //   // }

  //   cancelEdit = (cellInfo) => {
  //     const editRows = { ...this.state.editRows };
  //     editRows[cellInfo.index] = false;
  //     this.setState({ editRows });
  //     this.renderEditable(cellInfo);
  //   };

  //   editRow = (cellInfo) => {
  //     const editRows = { ...this.state.editRows };
  //     if (this.isEditable(cellInfo.index)) {
  //       editRows[cellInfo.index] = false;
  //       this.setState({ editRows });
  //       this.renderEditable(cellInfo);
  //       this.props.handleUpdate(cellInfo.original);
  //     } else {
  //       editRows[cellInfo.index] = true;
  //       this.setState({ editRows });
  //       this.renderEditable(cellInfo);
  //     }
  //   };

  //   isEditable = (index) => {
  //     const { editRows } = this.state;
  //     return index in editRows ? editRows[index] : false;
  //   };

  render() {
    const { data } = this.state;

    console.log("MY DATA", data);

    const columns = [
      {
        Header: "Amount",
        accessor: "amount",
        filterable: true,
        width: "150",
        Cell: this.renderEditable,
      },
      {
        Header: "Date",
        accessor: "date",
        filterable: true,
        width: "150",
        Cell: this.renderEditable,
      },
      {
        Header: "Type",
        accessor: "type",
        filterable: true,
        width: "150",
      },
      {
        Header: "Batch",
        accessor: "batchName",
        filterable: true,
        width: "150",
      },
      {
        Header: "Student",
        accessor: "studentName",
        filterable: true,
        width: "250",
      },
      {
        Header: "Comments",
        accessor: "comment",
        filterable: true,
        width: "150",
      },
    ];

    return (
      <ReactTable
        data={data}
        columns={columns}
        width={cellWidth}
        pageSizeOptions={[5, 6, 7, 8, 9, 10, 15, 20, 25, 50]}
        defaultPageSize={5}
        className="-striped -highlight"
        getTrProps={(state, rowInfo, column) => {
          return {
            style: {
              background: this.props.type === "income" ? "#CBF2E4" : "#F1D5D5",
            },
          };
        }}
        style={{
          fontSize: "12px",
          fontWeight: "bold",
          background: "teal",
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
      //   dispatch(addStudent(formData));
      //   dispatch(updateEnquiry(UpsertData));
      //   window.location = "/enquiries";
    },
  };
};

export default connect(null, mapDispatchToProps)(AccountsTable);
