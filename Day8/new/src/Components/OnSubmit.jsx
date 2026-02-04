import React, { useState } from 'react'

function OnSubmit() {
    const [email, setEmail]=useState('');

    const handleSubmit=(e)=>{
        e.preventDefault();
        alert("email submitted: "+email);
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder='email' onChange={(e)=>{setEmail(e.target.value)}}/>
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default OnSubmit
