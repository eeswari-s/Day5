import  { useState } from 'react'

function BooleanState() {
    const [show , setShow]=useState(false);
  return (
    <div>
          {show && <h1>this is boolean state</h1>}
      <button onClick={()=>setShow(!show)}>show</button>
    
    </div>
  )
}

export default BooleanState
