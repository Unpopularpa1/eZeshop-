import {createContext, useEffect, useState } from 'react'
import axios from 'axios'

// eslint-disable-next-line react-refresh/only-export-components
export const DataContext = createContext();
export const DataProvider = ({ children }) =>{
  const [data, setData] = useState([])

     useEffect(()=>{
     const fetchAllProducts = async () =>{
    try{
      const response = await axios.get('https://fakestoreapi.com/products')
      const data = await response.data;
      setData(data)
      console.log( data);
       
    }
    catch(error){
      console.log(error);
      }
  }
    fetchAllProducts();
  },[])
  
  return <DataContext.Provider value={{data, setData}}>
      {children}
    </DataContext.Provider>
}

