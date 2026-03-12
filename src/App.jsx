import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AllPopularCars from './pages/AllPopularCars'
import CarDetails from './pages/CarDetails'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cars" element={<AllPopularCars />} />
          <Route path="/car-details/:id" element={<CarDetails />} />
        </Routes>
        
      </div>
    </BrowserRouter>
  )
}

export default App
