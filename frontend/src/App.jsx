import React from 'react'
import Nevbar from './components/nevbar'
import Homepage from './pages/Homepage'
import { Route, Router, Routes } from 'react-router-dom'
import Categorypage from './pages/Categorypage'
import Savedpages from './pages/Savedpages'

function App() {
  return (
    <>
    <Nevbar/>
    <Routes>
      <Route path='/' element={<Homepage/>} />
      <Route path='/Category' element={<Categorypage/>}/>
      <Route path='/Saved' element={<Savedpages/>}/>
    </Routes>
    </>
  )
}

export default App

