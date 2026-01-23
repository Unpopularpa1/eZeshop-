import React, { useContext,  } from 'react'
import { DataContext } from '../context/DataContext'

const Category = () => {

    const {data}  = useContext(DataContext);  
    const uniqueCategory = (data, property) => {
        let newValue = data?.map((curr) => {
            return curr[property]//returns a key property of data i.e category
        })
       return [...new Set(newValue)]//removes duplicate data or returns unique data only
    }
    const uniqueCatagoryData = uniqueCategory(data, "category");//calling uniqueCategory function by passing parameters data and property with value category
    console.log(uniqueCatagoryData);


    

    
  return (
    <div className='bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#242434] -z-10 '>
        <div className="flex justify-evenly items-center gap-4 py-2 px-5">
            {
            uniqueCatagoryData.map((item, index)=>{
               return  (
                <div key={index}>
                    <button className="inline-block bg-linear-to-r from-red-700 to-purple-500 text-white px-6 py-3 rounded-md font-medium hover:scale-105 transition-transform duration-300">{item}</button>
                </div>)
            })
            }
        </div>      
    </div>
  )
}

export default Category


