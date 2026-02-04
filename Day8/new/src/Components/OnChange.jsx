import React, { useState } from 'react'

function OnChange() {
    const [name,setName]=useState('');

    const handleClick= (event)=>{
        setName(event.target.value);
    };
  return (
    <div>
      <input type="text" placeholder='Enter your name: ' onChange={handleClick}/>

      <h1>Name: {name}</h1>
    </div>
  )
}

export default OnChange
