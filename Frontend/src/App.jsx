import React from 'react'
import './App.css'
import Navbar from './Website1/Navbar'
import About from './Website1/About'
import Home from './Website1/Home'
import Gallery from './Website1/Gallery'
import Ourteam from './Website1/Ourteam'
import OurServices from './Website1/OurServices'
import Contact from './Website1/Contact'
import {BrowserRouter,Routes, Route} from 'react-router-dom'
import Footer from './Website1/Footer'


function App() {


  return (
    // fragments
    <>

<BrowserRouter>
<Navbar/>
<Routes>
  <Route path='/' element = {<Home/>}/>
  <Route path='/about' element = {<About/>}/>
  <Route path='/gallery' element = {<Gallery/>}/>
  <Route path='/services' element = {<OurServices/>}/>
  <Route path='/team' element = {<Ourteam/>}/>
  <Route path='/contact' element = {<Contact/>}/>
</Routes>
<Footer/>
</BrowserRouter>

    </>
  )
}

export default App
