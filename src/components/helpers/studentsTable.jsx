// import React, { Component } from "react";
// import Table from "../common/table";
// import { Progress } from "semantic-ui-react";

// const ProgressBar = ({ fees, feePaid }) => {
//   const fee = Number(fees);
//   if (fee === 0) return <Progress percent={0} />;
//   const perc = (Number(feePaid) / fee) * 100;

//   if (perc < 40) return <Progress percent={perc} error />;
//   else if (perc >= 40 && perc < 80) return <Progress percent={perc} warning />;
//   else return <Progress percent={perc} success />;
// };

// class StudentsTable extends Component {
//   columns = [
//     {
//       path: "firstName",
//       label: "First Name",
//     },

//     { path: "lastName", label: "Last Name" },
//     { path: "fees", label: "Fees" },
//     { path: "feePaid", label: "Fee Paid" },
//     { path: "phone", label: "Phone" },
//     { path: "email", label: "Email" },
//     {
//       // key: "progress",
//       // label: "Fee Status",
//       // content: (student) => (
//       //   <ProgressBar fees={student.fees} feePaid={student.feePaid} />
//       // ),
//     },
//   ];

//   render() {
//     const { students, onSort, sortColumn } = this.props;
//     return (
//       <Table
//         columns={this.columns}
//         data={students}
//         sortColumn={sortColumn}
//         onSort={onSort}
//       />
//     );
//   }
// }

// export default StudentsTable;

import React, { Component } from "react";
import { Button } from "semantic-ui-react";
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

  // componentDidUpdate(prevState) {
  //   if (prevState.editRows !== this.state.editRows) {
  //     this.renderEditable = this.renderEditable.bind(this);
  //   }
  // }

  editRow = (cellInfo) => {
    const editRows = { ...this.state.editRows };
    if (this.isEditable(cellInfo.index)) {
      editRows[cellInfo.index] = false;
    } else {
      editRows[cellInfo.index] = true;
    }
    this.setState({ editRows });
    this.renderEditable(cellInfo);
  };

  isEditable = (index) => {
    const { editRows } = this.state;
    return index in editRows ? editRows[index] : false;
  };

  render() {
    const { data } = this.state;

    console.log("DATA", data);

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
        Header: "Fees",
        accessor: "fees",
        filterable: true,
        Cell: this.renderEditable,
      },
      {
        Header: "Fee Paid",
        accessor: "feePaid",
        filterable: true,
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
        id: "editUpdate",
        accessor: "edit",
        Cell: (cellInfo) => (
          <Button
            onClick={() => this.editRow(cellInfo)}
            content={this.isEditable(cellInfo.index) ? "Update" : "Edit"}
            size="mini"
            color={this.isEditable(cellInfo.index) ? "blue" : ""}
          />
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
            <option value="true">Can Drink</option>
            <option value="false">Can't Drink</option>
          </select>
        ),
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

export default StudentsTable;
