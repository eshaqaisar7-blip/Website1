import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className='fixed z-50 w-full bg-gradient-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90% text-white border-b-2'>

      {/* Main Navbar */}
      <div className='h-[13vh] min-h-[70px] flex justify-between items-center px-5 sm:px-7 lg:px-9'>

        {/* Logo / Name */}
        <p className='font-bold text-lg sm:text-xl lg:text-2xl italic'>
          ESHA QAISAR TECHNICAL
        </p>

        {/* Desktop Menu */}
        <div className='hidden lg:flex gap-x-5 text-lg font-semibold italic'>

          <Link to='/' className='hover:underline hover:text-blue-900'>
            Home
          </Link>

          <Link to='/about' className='hover:underline hover:text-blue-900'>
            About Us
          </Link>

          <Link to='/gallery' className='hover:underline hover:text-blue-900'>
            Gallery
          </Link>

          <Link to='/services' className='hover:underline hover:text-blue-900'>
            Services
          </Link>

          <Link to='/team' className='hover:underline hover:text-blue-900'>
            Team
          </Link>

          <Link to='/contact' className='hover:underline hover:text-blue-900'>
            Contact Us
          </Link>

        </div>

        {/* Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className='lg:hidden text-3xl font-bold'
        >
          {isOpen ? '✕' : '☰'}
        </button>

      </div>


      {/* Mobile Menu */}
      {isOpen && (
        <div className='lg:hidden flex flex-col items-center gap-4 py-5 text-lg font-semibold italic bg-black/20'>

          <Link
            to='/'
            onClick={() => setIsOpen(false)}
            className='hover:underline'
          >
            Home
          </Link>

          <Link
            to='/about'
            onClick={() => setIsOpen(false)}
            className='hover:underline'
          >
            About Us
          </Link>

          <Link
            to='/gallery'
            onClick={() => setIsOpen(false)}
            className='hover:underline'
          >
            Gallery
          </Link>

          <Link
            to='/services'
            onClick={() => setIsOpen(false)}
            className='hover:underline'
          >
            Services
          </Link>

          <Link
            to='/team'
            onClick={() => setIsOpen(false)}
            className='hover:underline'
          >
            Team
          </Link>

          <Link
            to='/contact'
            onClick={() => setIsOpen(false)}
            className='hover:underline'
          >
            Contact Us
          </Link>

        </div>
      )}

    </div>
  )
}

export default Navbar