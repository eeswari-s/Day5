import React, { useState } from 'react'
import Child from './Child';


function Parent() {
    const[count, setCount]=useState(0);
    const[text,setText]=useState("");
  return (
    <div>
      <h1>React.memo example</h1>
      <input type="text" placeholder="typing...." onChange={(e)=>setText(e.target.value)}/>
      <button onClick={()=>setCount(count+1)}>Count</button>
      <p>typed text: {text}</p>
      <Child count={count}/>

    </div>
  )
}

export default Parent
