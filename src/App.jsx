import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Road from './routes/Routes'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
    <div className='bg-linear-to-r from-[#0f2c29] via-[#302b63] to-[#242434] -z-10'>   
     <BrowserRouter>     
           <Navbar />
           <Road />
           <Footer />         
     </BrowserRouter>  
      </div> 
    </>
  )
}
export default App
