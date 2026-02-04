import React from 'react'
import OnClick from './Components/OnClick'
import OnChange from './Components/OnChange'
import OnSubmit from './Components/OnSubmit'
import Loading from './Components/Loading'
import Error from './Components/Error'
import Login from './Components/Login'

function App() {
  return (
    <div>
      <OnClick/>
      <OnChange/>
      <OnSubmit/>
      <Loading/>
      <Error/>
      <Login/>
    </div>
  )
}

export default App
