import React from 'react'

function Child({count}) {
    console.log("child rendered");
  return (
    <div>
      <h1>Child count: {count}</h1>
    </div>
  )
}

export default React.memo(Child);
