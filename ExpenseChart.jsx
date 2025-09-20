import React from "react";
import Chart from "../../Chart/Chart";

const ExpenseChart = (props) => {
  const chartDataPoints = [
    { label: "JAB", value: 0 },
    { label: "FEB", value: 0 },
    { label: "Mar", value: 0 },
    { label: "Apr", value: 0 },
    { label: "May", value: 0 },
    { label: "Jun", value: 0 },
    { label: "Jul", value: 0 },
    { label: "Aug", value: 0 },
    { label: "Sep", value: 0 },
    { label: "Oct", value: 0 },
    { label: "Nov", value: 0 },
    { label: "Dec", value: 0 },
  ];

  for (let expense of props.expenses) {
    const expenseMonth = expense.date.getMonth(); // startin at  0 => January => 0 getMonth() returns a value between 0 and 11, where 0 represents January and 11 represents December.//
    chartDataPoints[expenseMonth].value += expense.amount;
    console.log(chartDataPoints[expenseMonth]);
    console.log(expense.amount);
  }
  

  return(


      <Chart dataPoints={chartDataPoints} />
  );

};

export default ExpenseChart;
