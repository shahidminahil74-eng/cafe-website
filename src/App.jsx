import { useState } from 'react'

import './App.css'
import Navbar from './components/navbar/navbar'
import Home from './components/home/home'
import Specialities from './components/specialities/specialities'
import Menu from './components/menu/menu'
import Footer from './components/footer/footer'
import About from './components/about/about'
import Contact from './components/contact/contact'
import { Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/specialities' element={<Specialities/>}/>
      <Route path='/menu' element={<Menu/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
    </Routes>
    <Footer/>
    
    </>
  )
}

export default App
