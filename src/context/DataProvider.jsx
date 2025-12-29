import {createContext, useState } from 'react'
import axios from 'axios'

// eslint-disable-next-line react-refresh/only-export-components
export const DataContext = createContext();

   export const DataProvider = ({ children }) =>{
  const [datastores, setDatastore] = useState([])

  const fetchAllProducts = async () =>{
    try{
      const res = await axios.get('https://fakestoreapi.com/products')
      const data = await res.data;
      setDatastore(data.datastore)
        console.log( data);
       
    }
    catch(error){
      console.log(error);
      }
  }

  
  return <DataContext.Provider value={{datastores, setDatastore, fetchAllProducts}}>
      {children}
    </DataContext.Provider>
}

