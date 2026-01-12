import React from 'react'
import Jscounter from './Components/jscounter'
import Counterapp from './Components/counterapp'
import StringState from './Components/StringState'
import BooleanState from './Components/BooleanState'
import ObjectState from './Components/ObjectState'
import ArrayState from './Components/ArrayState'


function App() {
  return (
    <div>
      <Jscounter />
       <br/>
      <Counterapp/>
       <br/>
      <StringState/>
      <br/>
      <BooleanState/>
      <br/>
      <ObjectState/>
      <br/>
      <ArrayState/>

      
    </div>
  )
}

export default App
