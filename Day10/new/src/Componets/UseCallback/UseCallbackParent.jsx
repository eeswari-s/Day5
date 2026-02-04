import React, { useCallback, useState } from 'react'
import ButtonChild from './ButtonChild';

function UseCallbackParent() {
    const[count, setCount]=useState(0);
    const[text,setText]=useState("");

    const handleClick = useCallback(()=>{
        setCount((prev)=>prev+1);
    },[]);
  return (
    <div>
      <h1>usecallbackexample</h1>

      <input type="text" placeholder="typing...." onChange={(e)=>setText(e.target.value)}/>
    
      <p>typed text: {text}</p>
      <p>count: {count}</p>
      <ButtonChild onClick={handleClick} />
    </div>
  )
}

export default UseCallbackParent
