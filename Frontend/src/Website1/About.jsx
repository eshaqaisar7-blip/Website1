import React from 'react'
import company from '../assets/company.jpeg'

const About = () => {
    return (
        <div className='bg-gray-700 italic text-white min-h-screen px-5 sm:px-8 lg:px-12'>

            {/* Heading */}
            <p className='text-center font-bold pt-24 sm:pt-28 text-2xl sm:text-3xl'>
                ABOUT US
            </p>

            <hr className='w-36 sm:w-44 mt-2 mx-auto' />

            {/* Content */}
            <div className='flex flex-col lg:flex-row justify-center lg:justify-around items-center gap-8 lg:gap-12 py-10 sm:py-12 lg:py-16'>

                {/* Image */}
                <img
                    src={company}
                    alt='Company'
                    className='border-2 border-dotted w-full max-w-[26rem] h-auto sm:h-80 object-cover'
                />

                {/* Text */}
                <p className='w-full max-w-[40rem] text-justify text-sm sm:text-base leading-7'>
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Maxime, corporis magnam. Aperiam modi voluptates a aspernatur
                    in, molestias assumenda voluptas nemo laboriosam non voluptatum
                    illo cum natus reiciendis? Reprehenderit, nostrum fugit!
                    Maxime, quasi. Aut obcaecati ipsum culpa placeat vero, aperiam
                    nesciunt in, eligendi dicta sint ab excepturi maxime omnis
                    soluta? Numquam minus dolore impedit asperiores molestiae
                    quidem temporibus, nam ea veritatis placeat, tempore explicabo
                    iure, voluptatibus inventore? Deleniti ex officiis obcaecati
                    beatae tenetur ea vero corrupti dolores distinctio vel soluta,
                    repellendus ipsam aspernatur officia exercitationem quos earum
                    dolore neque ullam minus nam. Assumenda porro ipsa possimus,
                    nesciunt ut molestias hic.
                </p>

            </div>
        </div>
    )
}

export default About