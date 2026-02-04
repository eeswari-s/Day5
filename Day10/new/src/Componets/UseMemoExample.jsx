import React, { useMemo, useState } from 'react'

function UseMemoExample() {
    const[count, setCount]=useState(0);
    const[number, setNumber]=useState(1000000000);

    //heavy calculation
    const heavycalculation=(num)=>{
        console.log("heavy calculation");
        let total=0;
        for(let i=0; i< num; i++){
            total +=i;
        }
        return total;
    };

    //usememo
    const result = useMemo(() =>{
        return heavycalculation(number);
    },[number]);
   
    
  return (
    <div>
      <h2>usememo example</h2>
      <p>Result: {result}</p>
      <p>Count: {count}</p>
      <button onClick={()=>setCount(count+1)}>Count</button>
      <button onClick={()=>setNumber(number+1)}>Number</button>
    </div>
  )
}

export default UseMemoExample
