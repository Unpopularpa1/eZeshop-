import React, { useContext, useEffect } from 'react'
import { DataContext } from '../context/DataProvider'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const Carousel = () => {
  const { datastores,fetchAllProducts}= useContext(DataContext);
  

  useEffect(()=>{
    fetchAllProducts();
  },[])
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  
  return (
    <div>
      <h1>Data Store</h1>


       <Slider {...settings}>
        {
          datastores?.slice(0,7)?.map((item,index) =>{
            return(
              <div key={index} className='bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#242434] -z-10 '>
                <div className='flex-gap-10 justify-center h-150 item-center px-4'>
                  <div className='space-y-6'>
                      <h3 className='text-red-400 font-semibold'>Powering you with the Best Electronics under Budget.</h3>
                      <h1 className='text-4xl font-bold uppercase line-clamp-3 w-125 text-white'>{item.title}</h1>
                      <p className='md:[500px] line-clamp-3 text-gray pr-7'>{item.description}</p>
                      <button className='bg-linear-to-r from-red-500 to -purple-300 text-white px-3 py-7 rounded-md cursor-pointer mt-2'>Shop Now</button>
                  </div>
                  <div>
                    <img src="item.image" alt="item.title" className='rounded-full w-125 hover:scale-105 transition-all shadow-2xl shadow-red=400'/>
                  </div>
               </div>
              </div>
            )
          })
        }

    
      
      
    </Slider>
  

      

      
    </div>
  )
}

export default Carousel
