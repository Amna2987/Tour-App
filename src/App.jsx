import './App.css'
import React from 'react'
import Home from './assets/Components/Home'
import Booking from './assets/Components/Booking'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/booking' element={<Booking />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
