import React, { useContext, } from 'react'
import { DataContext } from '../context/DataContext'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import {AiOutlineArrowLeft , AiOutlineArrowRight} from 'react-icons/ai';
import Category from './Category';

const Carousel = () => {
  const {data}= useContext(DataContext);
  
  function SamplePrevArrow (props){
    const {className, style ={}, onClick} = props;

  return (
    <div onClick={onClick} className={`arrow ${className}`} style = {{zIndex:3}}>
      <AiOutlineArrowLeft className="bg-red-500 p-2 rounded-full text-xl hover:scale-130" style= {{...style, display:"block", background: "#f55344" ,color:"white", position:"absolute", padding:"2px" , left:"50px"}}/>
    </div>
  ) }

   function SampleNextArrow (props){
    const {className, style= {}, onClick} = props;
  return (
    <div onClick={onClick} className={`arrow ${className}`} style = {{zIndex:3}}>
      <AiOutlineArrowRight className="bg-red-500 p-2 rounded-full text-xl hover:scale-130" style= {{...style, display:"block", background: "#f55344" ,color:"white", position:"absolute", padding:"2px" ,  right:"50px"}}/>
      ← </div>
  ) }


  var settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 500,
    pauseOnHover: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow to ="next" />,
    prevArrow: <SamplePrevArrow to ="prev" />,
  };
  
  return (
     <div className="w-screen h-screen overflow-hidden">
       <Slider {...settings}>
        {
          data?.slice(0,7)?.map((item,index) => {
            return(
              <div 
              key={index} 
              className='bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#242434] '>
               <div className="mx-auto px-6 py-16 flex flex-col-reverse md:flex-row items-center gap-10">

                  {/* Text Content */}
                  <div className='space-y-6 text-center md:text-left '>
                      <h3 className='text-orange-400 font-semibold'>Powering you with the Best Essentials under Budget.</h3>
                      <h1 className='text-3xl font-bold uppercase text-white line-clamp-3 w-125 '>{item.title}</h1>
                      <p className='text-gray-300 max-w-lg line-clamp-3'>{item.description}</p>
                      <button className="inline-block bg-linear-to-r from-red-700 to-purple-500 text-white px-6 py-3 rounded-md font-medium hover:scale-105 transition-transform duration-300">
                        Shop Now
                      </button>
                  </div>
                  
                  {/* Image Content */}
                   <div >
                    <img 
                    src={item.image} 
                    alt={item.title} 
                    className='h-100 w-100 rounded-full object-center hover:scale-105 transition-all shadow-2xl shadow-red-400 bg-cover p-5'/>
                   </div>
               </div>
              </div>
            )
          })
        }   
      
       </Slider>
       <Category />           
    </div>
  )
}

export default Carousel
