import React from 'react'
import Carousel from '../components/Carousel'
import Products from './Products'
import About from './About'
import Contact from './Contact'

const Home = () => {
  return (
    <>
      <Carousel />
      <Products />
      <About /> 
      {/* <Contact /> */}
    </>
  )
}

export default Home
