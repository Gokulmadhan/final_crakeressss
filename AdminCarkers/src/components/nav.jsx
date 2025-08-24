import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <>
    <div className="bg-gray-800 p-4 text-white flex gap-4">
       {/* <Link to="/" className="hover:text-red-400">Home</Link> */}
      <Link to="/orders" className="hover:text-red-400">OrdersList</Link>
      <Link to="/Crakersproducts" className="hover:text-red-400">Cracker</Link>
      </div>
    </>
  )
}

export default Navbar