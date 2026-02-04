import React, { useState } from 'react'

function Form({setFormData}) {
    const [name, setName]=useState('');
    const[email, setEmail]=useState('');

    const handleSubmit=(e)=>{
        e.preventDefault();
        setFormData({
            name,email
        });
    };
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <h2>Candidate form</h2>
            <input type="text" placeholder='enter your name' onChange={(e)=>setName(e.target.value)}/>
            <input type="email" placeholder='enter your email' onChange={(e)=>setEmail(e.target.value)}/>
            <button type='submit'>Submit</button>


        </form>
      
    </div>
  )
}

export default Form
