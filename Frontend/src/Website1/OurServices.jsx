import React from 'react'
import { FaRegCheckCircle } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";

const OurServices = () => {
    return (
        <div className='text-white bg-gray-700 py-24 px-4 italic'>

            <p className='text-center font-bold text-2xl sm:text-3xl'>
                OUR SERVICES
            </p>

            <hr className='w-48 sm:w-56 mt-2 mx-auto' />

            {/* Main Cards */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8 max-w-7xl mx-auto'>

                {/* div1 */}
                <div className='bg-black border-2 py-6 '>
                    <div className='text-center'>

                        <h1 className='font-semibold text-2xl sm:text-3xl'>
                            FREE
                        </h1>

                        <hr className='w-4/5 sm:w-64 mt-2 mx-auto border-2' />

                        <h2 className='font-semibold text-2xl sm:text-3xl pt-3'>
                            Price
                        </h2>

                        <p className='mt-2 font-semibold text-lg sm:text-xl'>
                            0.00 $/<sub>MONTH</sub>
                        </p>

                        <hr className='w-4/5 sm:w-64 mt-3 mx-auto' />

                        <p className='text-justify mx-6 sm:mx-10 mt-3 tracking-tighter leading-5'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Officiis reprehenderit, debitis odio cumque nisi aliquam
                            eligendi praesentium! Soluta, aspernatur quae.
                        </p>

                        <div className='flex items-center justify-around mt-8 px-4'>

                            <div className='text-justify font-semibold'>
                                <p>Get Information</p>
                                <p>Service</p>
                                <p>Packages</p>
                            </div>

                            <div>
                                <FaRegCheckCircle />
                                <RxCross2 className='mt-2' />
                                <RxCross2 className='mt-2' />
                            </div>

                        </div>

                    </div>
                </div>


                {/* div2 */}
                <div className='bg-black border-2 py-6 '>
                    <div className='text-center'>

                        <h1 className='font-semibold text-2xl sm:text-3xl'>
                            PROFECTIONAL
                        </h1>

                        <hr className='w-4/5 sm:w-64 mt-2 mx-auto border-2' />

                        <h2 className='font-semibold text-2xl sm:text-3xl pt-3'>
                            Price
                        </h2>

                        <p className='mt-2 font-semibold text-lg sm:text-xl'>
                            50.00 $/<sub>MONTH</sub>
                        </p>

                        <hr className='w-4/5 sm:w-64 mt-3 mx-auto' />

                        <p className='text-justify mx-6 sm:mx-10 mt-3 tracking-tighter leading-5'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Officiis reprehenderit, debitis odio cumque nisi aliquam
                            eligendi praesentium! Soluta, aspernatur quae.
                        </p>

                        <div className='flex items-center justify-around mt-8 px-4'>

                            <div className='text-justify font-semibold'>
                                <p>Get Information</p>
                                <p>Service</p>
                                <p>Packages</p>
                            </div>

                            <div>
                                <FaRegCheckCircle />
                                <FaRegCheckCircle className='mt-2' />
                                <FaRegCheckCircle className='mt-2' />
                            </div>

                        </div>

                    </div>
                </div>


                {/* div3 */}
                <div className='bg-black border-2 py-6 '>
                    <div className='text-center'>

                        <h1 className='font-semibold text-2xl sm:text-3xl'>
                            ENTER PRICE
                        </h1>

                        <hr className='w-4/5 sm:w-64 mt-2 mx-auto border-2' />

                        <h2 className='font-semibold text-2xl sm:text-3xl pt-3'>
                            Price
                        </h2>

                        <p className='mt-2 font-semibold text-lg sm:text-xl'>
                            20.00 $/<sub>MONTH</sub>
                        </p>

                        <hr className='w-4/5 sm:w-64 mt-3 mx-auto' />

                        <p className='text-justify mx-6 sm:mx-10 mt-3 tracking-tighter leading-5'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Officiis reprehenderit, debitis odio cumque nisi aliquam
                            eligendi praesentium! Soluta, aspernatur quae.
                        </p>

                        <div className='flex items-center justify-around mt-8 px-4'>

                            <div className='text-justify font-semibold'>
                                <p>Get Information</p>
                                <p>Service</p>
                                <p>Packages</p>
                            </div>

                            <div>
                                <RxCross2 />
                                <FaRegCheckCircle className='mt-2' />
                                <FaRegCheckCircle className='mt-2' />
                            </div>

                        </div>

                    </div>
                </div>

            </div>
        </div>
    )
}

export default OurServices