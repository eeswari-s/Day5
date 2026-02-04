import React from 'react'
import UseRefFocus from './Componets/UseRefFocus'
import UserReducerCounter from './Componets/UseReducer'
import UseMemoExample from './Componets/UseMemoExample'
import Parent from './Componets/Memo/Parent'
import UseCallbackParent from './Componets/UseCallback/UseCallbackParent'

function App() {
  return (
    <div>
      <UseRefFocus/>
      <UserReducerCounter/>
      <UseMemoExample/>
      <Parent/>
      <UseCallbackParent/>
    </div>
  )
}

export default App
