import React, { Component } from "react";
import Table from "../common/table";
import { Progress } from "semantic-ui-react";

const ProgressBar = ({ fees, feePaid }) => {
  const fee = Number(fees);
  if (fee === 0) return <Progress percent={0} />;
  const perc = (Number(feePaid) / fee) * 100;

  if (perc < 40) return <Progress percent={perc} error />;
  else if (perc >= 40 && perc < 80) return <Progress percent={perc} warning />;
  else return <Progress percent={perc} success />;
};

class StudentsTable extends Component {
  columns = [
    {
      path: "firstName",
      label: "First Name",
    },

    { path: "lastName", label: "Last Name" },
    { path: "fees", label: "Fees" },
    { path: "feePaid", label: "Fee Paid" },
    { path: "phone", label: "Phone" },
    { path: "email", label: "Email" },
    {
      key: "progress",
      label: "Fee Status",
      content: (student) => (
        <ProgressBar fees={student.fees} feePaid={student.feePaid} />
      ),
    },
  ];

  render() {
    const { students, onSort, sortColumn } = this.props;
    return (
      <Table
        columns={this.columns}
        data={students}
        sortColumn={sortColumn}
        onSort={onSort}
      />
    );
  }
}

export default StudentsTable;
