
import Router from "./components/Router"
import Child from "./components/Child"
import { Routes, Route } from 'react-router-dom'
import { createContext, useState } from "react"
export const Mycontext = createContext()

function App() {
  const [form,setForm] = useState({
        name : '',
        email : ''
    })
  return (
    <>
      <Mycontext.Provider value={{form,setForm}} >
        <Routes >
          <Route path='/' element={<Router />} />
          <Route path='/child' element={<Child />} />
        </Routes>
      </Mycontext.Provider>

    </>
  )
}

export default App
