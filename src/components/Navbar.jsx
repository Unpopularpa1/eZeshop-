import React from 'react'
import {NavLink} from 'react-router-dom'
import {ShoppingCart} from 'lucide-react'
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react'


const Navbar = () => {
  return (
    <>
      <nav className='bg-gray-700 text-white py-3 sticky top-0 z-50 w-screen'>
        <div className='max-w-6xl m-auto justify-center items-center'>

          < div className='flex gap-6 justify-between w-full items-center space-x-6 '>

              {/* Logo  and  Website Name */}
            <NavLink to={'/'} > <h1 className='font-bold text-2xl'>e<span className='text-orange-400'>Z</span>eshop</h1></NavLink>

            {/* Navigation Items  */}
            <div className='flex gap-6 justify-between'>
              
             <NavLink to="/" 
             className={({ isActive }) => isActive ? "text-orange-400" : "text-white hover:scale-110"}
             >Home</NavLink>

             <NavLink to="/products" 
             className={({ isActive }) => isActive ? "text-orange-400" : "text-white hover:scale-110"}
             >Products </NavLink>

            <NavLink to="/about" 
             className={({ isActive }) => isActive ? "text-orange-400" : "text-white hover:scale-110"}
             >About </NavLink>

             {/* <NavLink to="/contact" 
             className={({ isActive }) => isActive ? "text-orange-400" : "text-white hover:scale-110"}
             >Contact </NavLink> */}

            <NavLink to="/cart" 
             className={({ isActive }) => isActive ? "text-orange-400" : "text-white hover:scale-110"}
             > <ShoppingCart /> </NavLink>  
            
            
           <div className="bg-orange-700  px-3 rounded-full hover:bg-orange-500 hover:scale-110 ">
              <SignedOut >
               <SignInButton />
              </SignedOut>
 
              <SignedIn>
                <UserButton />
              </SignedIn>
           </div>
           </div>

            </div>

            </div>
          </nav>
        
    </>
  )
}

export default Navbar
