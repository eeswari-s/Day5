import React from 'react'

function jscounter() {
    let count=0;
    const increase=()=> {
        count=count + 1;
        document.getElementById("count").innerHTML=count;
    };
    const decrease=()=>{
        count=count - 1;
        document.getElementById("count").innerHTML=count;
    };
  return (
    <div>
      <h2 id="count">0</h2>
      <button onClick={increase}>increase</button>
      <button onClick={decrease}>decrease</button>
    </div>
  )
}

export default jscounter
