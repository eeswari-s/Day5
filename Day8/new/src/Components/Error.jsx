import React, { useState } from 'react'

function Error() {
    const[error,setError]=useState("");
  return (
    <div>
        {error ? <p>{error}</p>:<p>no error</p>}

        <button onClick={() => setError(!error)}>Toggle Error</button>
      
    </div>
  )
}

export default Error
