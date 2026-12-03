import React from 'react'
import Elon from '../assets/Elon Musk Twitter CEO.jpeg'
import Manager from '../assets/Managing Director.jpeg'
import Pichai from '../assets/Sundar Pichai google CEO.jpeg'

const Ourteam = () => {

    const team = [
        {
            image: Elon,
            name: 'Elon Musk',
            position: 'CEO & Founder',
        },
        {
            image: Manager,
            name: 'Hira Butt',
            position: 'Managing Director',
        },
        {
            image: Pichai,
            name: 'Sundar Pichai',
            position: 'VCEO & Planner',
        }
    ]

    return (
        <div className='text-white text-center bg-gray-700 pt-24 pb-12 px-5 sm:px-8 lg:px-12 italic min-h-screen'>

            {/* Heading */}
            <p className='font-bold text-2xl sm:text-3xl'>
                OUR TEAM
            </p>

            <hr className='w-36 sm:w-44 mt-2 mx-auto' />


            {/* Team Cards */}
            <div className='flex flex-col lg:flex-row items-center justify-center gap-8 mt-10 max-w-7xl mx-auto'>

                {team.map((member, index) => (

                    <div
                        key={index}
                        className='
                            bg-black
                            w-full
                            max-w-[28rem]
                            lg:w-1/3
                            border-4
                            border-double
                            hover:border-dashed
                            hover:scale-105
                            transition
                            duration-700
                            overflow-hidden
                        '
                    >

                        {/* Image */}
                        <img
                            src={member.image}
                            alt={member.name}
                            className='
                                w-full
                                h-64
                                sm:h-72
                                lg:h-80
                                object-cover
                            '
                        />

                        {/* Information */}
                        <div className='py-5 px-2'>

                            <p className='text-xl sm:text-2xl font-semibold tracking-widest name'>
                                {member.name}
                            </p>

                            <p className='text-xs sm:text-sm py-2'>
                                {member.position}
                            </p>

                            <p className='text-sm text-orange-400 skill'>
                                Web Developer
                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default Ourteam

