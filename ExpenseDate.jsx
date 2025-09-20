// import React from 'react';
// import './expensedate.css';

// const ExpenseDate = (props) => {

//   // const month = props.date.toISOString('en-US', { month: 'long'});
//   // const year = props.date.toISOString('en-US', { day: '2-digit'});
//   // const date= props.date.getFullYear();

//   const month =  props.date.toLocaleString('default', { month: 'long' });
//   const year =  props.date.getFullYear();
//   const date =  props.date.getDate();

//   return (
//     <div className='expense-date'>
//      <div>{month}</div>
//       <div>{year}</div>
//       <div>{date}</div>
//     </div>
//   )
// }

// export default ExpenseDate; 



import './ExpenseDate.css';

function ExpenseDate(props) {
  const month = props.date.toLocaleString('en-US', { month: 'long' });
  const day = props.date.toLocaleString('en-US', { day: '2-digit' });
  const year = props.date.getFullYear();

  return (
    <div className="expense-date">
      <div className="expense-date__month">{month}</div>
      <div className="expense-date__year">{year}</div>
      <div className="expense-date__day">{day}</div>
    </div>
  );
}

export default ExpenseDate;