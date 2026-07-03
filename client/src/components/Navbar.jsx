import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='flex justify-between items-center h-[10%] p-5 bg-gray-700 text-white'>
      <div className='text-2xl'>Todo app</div>
      <div className='flex gap-2'>
        <Link to='/' >Home</Link>
        <Link to='/reducer' >Reducer</Link>
      </div>
      <div className='text-2xl'>User</div>

    </nav>
  )
}

export default Navbar
