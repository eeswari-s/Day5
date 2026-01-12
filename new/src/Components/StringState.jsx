import  { useState } from 'react'

function StringState() {
    const [name , setName]=useState("Guset");
  return (
    <div>
      <h1>Hello {name} welcome to our mernstack session</h1>
      <button onClick={()=>setName("Harish")}>Add My Name</button>
    </div>
  )
}

export default StringState
