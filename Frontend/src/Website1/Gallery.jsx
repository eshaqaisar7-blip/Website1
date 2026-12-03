import React from 'react'
import img1 from '../assets/img1.jpeg'
import img2 from '../assets/img2.jpeg'
import img3 from '../assets/img3.jpeg'
import img4 from '../assets/img4.jpeg'
import img5 from '../assets/img5.jpeg'
import img6 from '../assets/img6.jpeg'
import img7 from '../assets/img7.jpeg'
import img8 from '../assets/img8.jpeg'
import img9 from '../assets/img9.jpeg'

const Gallery = () => {

  const images = [
    img1, img3, img2,
    img4, img5, img6,
    img7, img8, img9
  ]

  return (
    <div className='pt-24 min-h-screen bg-gray-700 px-5 sm:px-8 lg:px-12'>

      {/* Heading */}
      <p className='text-center text-white font-bold text-2xl sm:text-3xl italic'>
        IMAGE GALLERY
      </p>

      <hr className='w-52 sm:w-60 mt-2 mx-auto' />

      {/* Gallery */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 pb-10'>

        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Gallery ${index + 1}`}
            className='
              w-full
              h-52
              sm:h-56
              lg:h-52
              object-cover
              opacity-40
              hover:opacity-95
              hover:scale-105
              hover:border-2
              transition
              duration-700
            '
          />
        ))}

      </div>

    </div>
  )
}

export default Gallery