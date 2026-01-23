import React, { useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { DataContext } from '../context/DataContext';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data } = useContext(DataContext);

    const product = data.find(
        item => item.id === Number(id)
    );
    if(!product){
     <p className='font-bold text-center text-red-500'>Product not found</p>
    }

  return (
     <div className=" h-screen max-w-4xl mx-auto p-6">
      <button 
        onClick={() => navigate(-1)}
        className="max-w-4xl mx-auto p-6 hover:scale-110 transition"
      >
       ← Back
      </button>

      <div className="bg-linear-to-r from-[#0f2c29] via-[#302b63] to-[#242434] -z-10 rounded-lg shadow p-6 grid md:grid-cols-2 gap-6">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-64 object-center rounded"
        />

        <div>
          <h1 className="text-2xl font-bold mb-3">
            {product.title}
          </h1>

          <p className="text-white mb-4">
            {product.description}
          </p>

          <p className="text-xl font-semibold mb-4">
            ${product.price}
          </p>

          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Add to Cart
          </button>
        </div>
      </div>      
    </div>
  )
}

export default ProductDetails
