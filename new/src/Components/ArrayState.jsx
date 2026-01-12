import React, { useState } from 'react'

function ArrayState() {
    const [students, setStudents]=useState(["john","jane","bob","smith"]);
  return (
    <div>
      <ul>
        {students.map((s,index)=>(
            <li key={index}>{s}</li>
       ) )}
      </ul>
      <button onClick={()=>setStudents([...students,"harish"])}>Add</button>
    </div>
  )
}

export default ArrayState
