import React from "react";
import { Statistic } from "semantic-ui-react";

const Statistics = () => (
  <Statistic.Group size="tiny">
    <Statistic color="grey">
      <Statistic.Value>4</Statistic.Value>
      <Statistic.Label>Batches</Statistic.Label>
    </Statistic>
    <Statistic color="orange">
      <Statistic.Value>80</Statistic.Value>
      <Statistic.Label>Branches</Statistic.Label>
    </Statistic>
    <Statistic color="yellow">
      <Statistic.Value>280</Statistic.Value>
      <Statistic.Label>Students</Statistic.Label>
    </Statistic>
    <Statistic color="olive">
      <Statistic.Value>1234556</Statistic.Value>
      <Statistic.Label>Income</Statistic.Label>
    </Statistic>
    <Statistic color="red">
      <Statistic.Value>100202</Statistic.Value>
      <Statistic.Label>Expense</Statistic.Label>
    </Statistic>
    <Statistic color="teal">
      <Statistic.Value>82000</Statistic.Value>
      <Statistic.Label>Tax</Statistic.Label>
    </Statistic>
    <Statistic color="purple">
      <Statistic.Value>2324</Statistic.Value>
      <Statistic.Label>GST</Statistic.Label>
    </Statistic>
  </Statistic.Group>
);

export default Statistics;
