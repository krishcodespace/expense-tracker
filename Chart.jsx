// import React from 'react';

// import ChartBar from './ChartBar';
// import "./Chart.css";

// const Chart = (props) => {

//     const dataPointValues = props.dataPoints.map(dataPoint => datatPoint.value)
//     const  totalMaximum = Math.max(...dataPointValues);

//   return (
//     <div className='chart'>

//     {props.datapoints.map((dataPoint)=>{
//         <ChartBar 
//         key={dataPoint.label}
//          value = {dataPoint.value}
//          maxValue={totalMaximum}
//          label={dataPoint.label}  

//         />
//     })}

//     </div>
//   )
// }

// export default Chart

import React from 'react';

import ChartBar from './ChartBar';
import './Chart.css';

const Chart = (props) => {
    
  // const dataPointValues = props.dataPoints.map(dataPoint => dataPoint.value);
  const dataPointValues = props.dataPoints.map((dataPoint) => (dataPoint.value));
  const totalMaximum = Math.max(...dataPointValues);
  console.log("datapointvalues::>>",...dataPointValues);

  console.log('totalMaximum=>👌',totalMaximum);

  return (
    <div className='chart'>
      {props.dataPoints.map((dataPoint) => (
        <ChartBar
          key={dataPoint.label}
          value={dataPoint.value}
          maxValue={totalMaximum}
          label={dataPoint.label}
        />
      ))}
    </div>
  );
};

export default Chart;