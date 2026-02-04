import React, { useState } from 'react'

function Loading() {
    const[loading,setLoading]=useState(true);
  return (
    <div>
      {loading && <h1>Loading...</h1>}
      <button onClick={() => setLoading(!loading)}>Toggle Loading</button>
    </div>
  )
}

export default Loading
