import React from 'react'
import img1 from '../assets/img1.jpeg'
import img2 from '../assets/img2.jpeg'
import img3 from '../assets/img6.jpeg'
import img4 from '../assets/img5.jpeg'

const Footer = () => {
  return (
    <div className='text-white bg-black'>

      {/* Main Footer */}
      <div className='bg-black italic grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-5 items-center py-10 px-5 sm:px-8 lg:px-10'>

        {/* Section 1 */}
        <div className='w-full'>
          <h1 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-300 pb-4'>
            ESHA QAISAR ABBASS BUTT TECHINICAL
          </h1>

          <p className='text-sm text-justify leading-6'>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
            Inventore, placeat quis vero excepturi necessitatibus quidem!
            Debitis repellat libero necessitatibus sapiente.
          </p>
        </div>


        {/* Section 2 */}
        <div className='w-full flex flex-col items-center'>

          <h1 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-center pb-5 text-blue-300'>
            PROJECTS
          </h1>

          <ul className='list-disc text-sm sm:text-base'>
            <li>Software Development</li>
            <li>Web Development</li>
            <li>Transport</li>
            <li>Shopping Mall</li>
            <li>7 Star Hotels</li>
          </ul>

        </div>


        {/* Section 3 */}
        <div className='w-full flex flex-col gap-2'>

          <div className='flex gap-2'>
            <img
              src={img1}
              alt=''
              className='border-2 w-1/2 h-32 sm:h-40 lg:h-40 object-cover'
            />

            <img
              src={img2}
              alt=''
              className='border-2 w-1/2 h-32 sm:h-40 lg:h-40 object-cover'
            />
          </div>

          <div className='flex gap-2'>
            <img
              src={img3}
              alt=''
              className='border-2 w-1/2 h-32 sm:h-40 lg:h-40 object-cover'
            />

            <img
              src={img4}
              alt=''
              className='border-2 w-1/2 h-32 sm:h-40 lg:h-40 object-cover'
            />
          </div>

        </div>

      </div>


      {/* Copyright */}
      <p className='text-center italic tracking-wide text-xs sm:text-sm pb-4 px-3'>
        Copy Right @ 2026 All Rights Reserved. Design by
        <span className='text-blue-400 font-semibold'>
          {' '}
          <u>Esha Qaisra</u>
        </span>
      </p>

    </div>
  )
}

export default Footer