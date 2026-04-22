import React, { useContext } from 'react';
import { Mycontext } from '../App';


export default function Child() {
    const {form} = useContext(Mycontext)
  return (
  <>
    <h1>Child</h1>
   <h2>hi  {form.name}</h2>
  </>
  )
}
