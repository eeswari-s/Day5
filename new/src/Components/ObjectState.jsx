import  { useState } from 'react'

function ObjectState() {
    const[user , setUser]=useState({
        email:" ",
        password:" "
    });

    const handleChange=(e)=>{
        setUser({
            ...user,
            [e.target.name]:e.target.value
        });
    };
  return (
    <div>
      <input 
      type="email"
      name="email"
      placeholder="Enter your email"
      onChange={handleChange}/>
      <br/>
      <br/>
      <input 
      type="password"
      name="password"
      placeholder="Enter your password"
      onChange={handleChange}/>
      <br/>
      <br/>
      <h2>Email:{user.email}</h2>
      
    </div>
  )
}

export default ObjectState
