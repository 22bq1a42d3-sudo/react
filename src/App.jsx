import React from 'react'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Login from './Login'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import DoctorDetails from './DoctorDetails'
import AddDoctor from './AddDoctor'
import EditDoctor from './EditDoctor'

export default function App() {
  return (
    <div>
  <BrowserRouter>
  <Navbar/>
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/doctor/:id/" element={<DoctorDetails/>}/>
    <Route path="/add-doctor" element={<AddDoctor/>}/>
    <Route path="/edit-doctor/:id" element={<EditDoctor/>}/>
  </Routes>
  </BrowserRouter>   
    </div>
  )
}
