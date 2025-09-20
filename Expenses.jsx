import React, { useState } from "react";
import ExpenseItem from "../Expenseitem/ExpenseItem";
import Card from "../../UI/Card";
import ExpenseFilter from "../ExpenseFilter/ExpenseFilter";
import "./expenses.css";
import ExpensesList from "../ExpensesList/ExpensesList";
import ExpenseChart from "../ExpenseChart/ExpenseChart";

function Expenses(props) {
  const [filteredYear, setFilteredYear] = useState("2020");

  const filterChangeHandler = (DropListYear) => {
    setFilteredYear(DropListYear);
    console.log("selected Year from option lis=t>>",DropListYear);
  };

  const filteredExpenses = props.items.filter(expense => {

    return expense.date.getFullYear().toString() === filteredYear;
  })
  console.log(props.items);
  console.log("filterdYear:>>",filteredYear);


  // if (filteredExpenses.length > 0) {
  //      expensesContent =  filteredExpenses.map((expense) => (
  //     <ExpenseItem
  //     key={expense.id}
  //       title={expense.title}
  //       amount={expense.amount}
  //       date={expense.date}
  //     />
  //   ))  }

  return (
    <li> 


    <Card className="expenses">
      <ExpenseFilter
        selected={filteredYear}
        onChangeFilter={filterChangeHandler}
      />
      <ExpenseChart expenses={filteredExpenses} />
      <ExpensesList  items={filteredExpenses}/>
      {/* {expensesContent} */}
       
       {/* {filteredExpenses.length === 0 &&  <p> NO Expenses found.</p>}
       {filteredExpenses.length > 0 && 
         filteredExpenses.map((expense) => (
        <ExpenseItem
        key={expense.id}
          title={expense.title}
          amount={expense.amount}
          date={expense.date}
        />
      ))  } */}
     
      {/* {props.items.Expenses(expense) => (
        <ExpenseItem
        key={expense.id}
          title={expense.title}
          amount={expense.amount}
          date={expense.date}
        />
      ))} */}
      {/* <ExpenseItem
        title={props.items[0].title}
        amount={props.items[0].amount}
        date={props.items[0].date}
      />
      <ExpenseItem
        title={props.items[1].title}
        amount={props.items[1].amount}
        date={props.items[1].date}
      />
      <ExpenseItem
        title={props.items[2].title}
        amount={props.items[2].amount}
        date={props.items[2].date}
      />
      <ExpenseItem
        title={props.items[3].title}
        amount={props.items[3].amount}
        date={props.items[3].date}
      /> */}
    </Card>
    </li>
  );
}

export default Expenses;
