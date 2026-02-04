import React from 'react'

function Preview({data}) {
  return (
    <div>
      <h2>preview</h2>
      <p>Name:{data.name}</p>
      <p>Email:{data.email} </p>
    </div>
  )
}

export default Preview
