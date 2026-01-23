import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Products from '../pages/Products'
import Home from '../pages/Home'
import Contact from '../pages/Contact'
import Cart from '../pages/Cart'
import About from '../pages/About'
import ProductDetails from '../pages/ProductDetails'

const Road = () => {
  return (
    <>
    <Routes>
      <Route path='/' element ={<Home />} />
      <Route path='/cart' element ={<Cart />} />
      <Route path='/about' element ={<About />} />
      {/* <Route path='/contact' element ={<Contact />} /> */}
      <Route path='/products' element ={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />} />

     </Routes>
    </>
  )
}

export default Road
