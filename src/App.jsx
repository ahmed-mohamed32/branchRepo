import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom'
import About from './about'
function App() {
 const [name ,setName] =useState(0);
 function handeling(e){
 e.preventDefault();
 alert("Hello "+name);
 }
  return (
   <div>
    <form  onSubmit={handeling}>
      <input type="text" placeholder='Enter your name' onChange={(e) => setName(e.target.value)} />
      <br />
      <br />
      <button type='submit' onClick={()=> console.log('you clicked on submit button')}>Submit</button>
    </form>
   </div>
  )
}

export default App
