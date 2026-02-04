import React, { useState } from 'react'

function Login() {
    const[isLoggedIn, setIsLoggedIn]=useState(false);
  return (
    <div>
        {isLoggedIn ? <h1>Dashboard</h1>:<h1>Please login</h1>}
        <button onClick={() => setIsLoggedIn(true)}>Login</button>
        <button onClick={() => setIsLoggedIn(false)}>Logout</button>

      
    </div>
  )
}

export default Login
