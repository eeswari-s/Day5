import React, { useState } from 'react'
import Form from './Form';
import Preview from './Preview';

function App() {
  const[formData,setFormData]=useState(null);
  return (
    <div>
      {!formData ? (

      <Form setFormData={setFormData}/>
      ) : (
        <Preview data={formData}/>
      )}
    </div>
  )
}

export default App
