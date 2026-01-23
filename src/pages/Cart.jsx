import React, { useContext } from "react";
import { DataContext } from "../context/DataContext";
import { CartContext } from "../context/CartContext/CartContext";
import { Link } from "react-router-dom";
import ShowCart from '../components/ShowCart'

const Cart = () => {
  const { data } = useContext(DataContext);
  const { cart, handleAddToCart, handleIncrease, handleDecrease} = useContext(CartContext);

  return (
    <div className="flex flex-col md:flex-row gap-6 p-6 min-h-screen bg-linear-to-r from-[#0f2c29] via-[#302b63] to-[#242434] -z-10">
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
      <div className="w-full md:w-96 bg-linear-to-r from-pink-300 to-red-300 p-4 rounded-lg shadow">
        <ShowCart cart={cart}
                  onIncrease={handleIncrease}
                  onDecrease={handleDecrease}
        />
      </div>
    </div>
  );
};

export default Cart;
