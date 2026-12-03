import React from 'react'

const Contact = () => {
    return (
        <div className='text-white py-24 px-5 sm:px-8 lg:px-12 bg-gray-700 italic min-h-screen'>

            {/* Heading */}
            <p className='text-center font-bold text-2xl sm:text-3xl'>
                CONTACT US
            </p>

            <hr className='w-44 sm:w-52 mt-2 mx-auto' />


            {/* Main Contact Section */}
            <div className='flex flex-col lg:flex-row w-full max-w-7xl mx-auto mt-8'>

                {/* Left Section */}
                <div className='w-full lg:w-5/12 px-6 sm:px-8 py-10 lg:py-24 bg-black'>

                    <p className='text-2xl sm:text-3xl font-bold pb-5'>
                        CONTACT US FORM
                    </p>

                    <p className='text-sm text-justify leading-6'>
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                        Commodi dolorum nulla sapiente consequatur pariatur itaque,
                        odit laudantium ratione modi at nostrum aperiam necessitatibus.
                        Doloribus officiis unde excepturi et soluta. Incidunt vitae
                        porro neque eius et accusamus error consequuntur minima rem
                        molestiae voluptatibus omnis explicabo provident temporibus
                        qui quisquam voluptates obcaecati delectus laborum, corporis
                        numquam blanditiis. Vero quasi, quia natus repellat alias amet
                        ea eius et sed non hic ipsum suscipit!
                    </p>

                </div>


                {/* Right Section / Form */}
                <div className='w-full lg:w-7/12'>

                    <form className='bg-white text-sm text-black p-6 sm:p-8'>

                        {/* Name */}
                        <label htmlFor='yourname'>
                            YOUR NAME:
                        </label>

                        <input
                            type='text'
                            name='yourname'
                            id='yourname'
                            placeholder='--enter your name--'
                            required
                            className='border-2 w-full mt-1 p-2 outline-none'
                        />

                        <br /><br />


                        {/* Email */}
                        <label htmlFor='email'>
                            EMAIL ADDRESS:
                        </label>

                        <input
                            type='email'
                            name='email'
                            id='email'
                            placeholder='--enter your e-mail address--'
                            required
                            className='border-2 w-full mt-1 p-2 outline-none'
                        />

                        <br /><br />


                        {/* Message */}
                        <label htmlFor='message'>
                            MESSAGE:
                        </label>

                        <textarea
                            name='message'
                            id='message'
                            rows='8'
                            required
                            className='border-2 w-full mt-1 p-2 outline-none resize-none'
                        ></textarea>

                        <br /><br />

                        {/* Submit Button */}
                        <button
                            type='submit'
                            className='
                                h-10
                                w-full
                                sm:w-40
                                bg-slate-400
                                text-white
                                text-lg
                                rounded-md
                                border-2
                                border-black
                                italic
                                hover:bg-slate-500
                                transition
                            '
                        >
                            Submit
                        </button>

                    </form>

                </div>

            </div>

        </div>
    )
}

export default Contact