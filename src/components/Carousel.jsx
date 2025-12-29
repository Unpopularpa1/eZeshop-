import React, { useContext } from 'react'
import { DataContext } from '../context/DataProvider'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { ArrowBigDown } from 'lucide-react';

const Carousel = () => {
  const { datastores}= useContext(DataContext);
  


  var settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };
  
  return (
     <div className="w-full overflow-hidden">
       <Slider {...settings}>

        {
          datastores?.slice(0,7)?.map((item,index) =>{
            return(
              <div key={index} className='bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#242434] -z-10 '>
               <div className="container mx-auto px-6 py-16 flex flex-col-reverse md:flex-row items-center gap-10">

                  {/* Text Content */}
                  <div className='space-y-6 text-center md:text-left '>
                      <h3 className='text-red-400 font-semibold'>Powering you with the Best Essentials under Budget.</h3>

                      <h1 className='text-3xl font-bold uppercase text-white line-clamp-3 w-125 '>{item.title}</h1>

                      <p className='text-gray-300 max-w-lg line-clamp-3'>{item.description}</p>

                       <button className="inline-block bg-linear-to-r from-red-500 to-purple-500 text-white px-6 py-3 rounded-md font-medium hover:scale-105 transition-transform duration-300">Shop Now</button>
                  </div>

                  
                  {/* Image Content */}
                   <div className="flex justify-center">

                    <img src={item.image} alt={item.title} className='rounded-full w-125 hover:scale-105 transition-all shadow-2xl shadow-red=400'/>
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
