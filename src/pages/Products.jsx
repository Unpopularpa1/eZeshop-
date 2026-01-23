// import React, { useContext } from 'react'
// import { Link } from 'react-router-dom';
// import { DataContext } from '../context/DataContext'
// import { CartContext } from '../context/CartContext/CartContext';

// const Products = () => {
// const {data}= useContext(DataContext);
// const {handleAddToCart} = useContext(CartContext)

//   return (
//     <div  className='bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#242434] -z-10 '>
//       <h1 className='text-2xl text-center pt-10'> Products </h1>
//       <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 gap-5'>
//         {
//           data?.map((item)=>(
//             <Link key={item.id}
//                    to={`/products/${item.id}`}
//                   className='m-5 p-2'
//             >
//               <img src={item.image}
//               alt={item.title}
//               className="h-40 w-full object-center mb-3"/>
//               <h2 className='font-semibold text-center'>{item.title}</h2>
//               <p className='text-black line-clamp-3'>{item.description}</p>
//               <p className=' font-semibold text-black text-center'> ${item.price}</p>
//               <button
//               onClick={() => handleAddToCart(item)}
//               className="bg-blue-400 text-white w-full py-2 rounded"
//             >
//               Add to Cart
//             </button>
//           </Link>
//           )
//         )}
//         </div>
//       </div>
//   )
// }

// export default Products



import React, { useContext } from "react";
import { DataContext } from "../context/DataContext"; 
import { CartContext } from "../context/CartContext/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { data } = useContext(DataContext);
  const { handleAddToCart, } = useContext(CartContext);

  return (
     <div  className='bg-linear-to-r from-[#0f1c29] via-[#302b63] to-[#242434] -z-10 '>
      <h1 className='font-bold text-center pt-10 pb-5'> Products </h1>      
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">
        {data?.map((item) => (
          <div key={item.id} className="border p-4 rounded">

            <Link
              to={`/products/${item.id}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-40 w-full object-contain mb-3"
              />

              <h2 className="font-semibold text-center">
                {item.title}
              </h2>

              <p className="text-black line-clamp-3">
                {item.description}
              </p>

              <p className="font-semibold text-black text-center">
                ${item.price}
              </p>
            </Link>

            <button
              onClick={() => handleAddToCart(item)}
              className="bg-blue-400 text-white w-full py-2 rounded"
            >
              Add to Cart
            </button>

          </div>
        ))}
      </div>
      
    </div>
  );
};

export default Cart;

