import { useState } from 'react'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'

import List from './pages/List'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/list' element={<List/>}/>
    
  </Routes>
    </>
  )
}

export default App
