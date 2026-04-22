
import React, { createContext, useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Child from './Child'
import { Mycontext } from '../App'


export default function Router() {
    const {form,setForm} = useContext(Mycontext)
const navigate = useNavigate()
  
    const handle = (e) =>{
   setForm({...form, [e.target.name]:e.target.value})
    }
 
const handlebutton = () =>{
 if(!form.name || !form.email) {
    alert ('fill both fields')
}else{
    navigate('/child')
}
}
  return (
    <>
    <input type="text" placeholder='enter your name'  name='name' value={form.name} onChange={handle}/>
    <input type="text" placeholder='enter your email'  name='email' value={form.email} onChange={handle}/>
    <button onClick={handlebutton} >login</button>
    
    </>
  )
}
