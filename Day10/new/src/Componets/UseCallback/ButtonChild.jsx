import React from 'react'

function ButtonChild({onClick}) {
    console.log("button child rendered");
  return (
    <div>
      <button onClick={onClick}>Click</button>
      
    </div>
  )
}

export default React.memo(ButtonChild);
