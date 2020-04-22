import React, { Component } from "react";
import { Grid, Segment } from "semantic-ui-react";
import ChartDiagram from "../common/chartDiagram";

class StatComponent extends Component {
  state = {
    incomeExpense: [
      ["Item", "Amount"],
      ["Income", 100000],
      ["Expense", 30000],
    ],
    feeStatus: [
      ["Item", "Number"],
      ["< 50% Fee Paid", 250],
      ["> 50% Fee Paid", 100],
      ["Total Fee Paid", 33],
    ],
    barInput: [
      ["Year", "Visitations", { role: "style" }],
      ["2010", 10, "color: gray"],
      ["2020", 14, "color: #76A7FA"],
      ["2030", 16, "color: blue"],
      [
        "2040",
        22,
        "stroke-color: #703593; stroke-width: 4; fill-color: #C5A5CF",
      ],
      ["2010", 10, "color: gray"],
      ["2020", 14, "color: #76A7FA"],
    ],
    selectedBranchId: "",
  };

  render() {
    return (
      <Segment>
        <Grid padded="horizontally" columns="four">
          <Grid.Row>
            <Grid.Column width="5">
              <ChartDiagram
                data={this.state.incomeExpense}
                heading="Income/Expense"
                colorList={["teal", "red"]}
                is3d={true}
                chartType="PieChart"
                chartWidth="330px"
                chartHt="200px"
              />
            </Grid.Column>
            <Grid.Column width="5">
              <ChartDiagram
                data={this.state.feeStatus}
                heading="Fee Collection Status"
                colorList={["orangered", "orange", "teal"]}
                is3d={true}
                chartType="PieChart"
                chartWidth="330px"
                chartHt="200px"
              />
            </Grid.Column>
            <Grid.Column width="5">
              <ChartDiagram
                data={this.state.barInput}
                heading="Fee Collection Status"
                colorList={["orangered", "orange", "teal"]}
                is3d={true}
                chartType="Bar"
                chartWidth="330px"
                chartHt="200px"
              />
            </Grid.Column>
          </Grid.Row>
        </Grid>
      </Segment>
    );
  }
}

export default StatComponent;
