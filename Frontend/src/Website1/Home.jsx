import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="relative w-full pt-16">

      <Swiper
        modules={[Pagination, Autoplay, Navigation]}
        pagination={{ clickable: true }}
        navigation
        autoplay={{ delay: 3000 }}
        loop={true}
        className="h-[calc(100vh-4rem)] sm:h-[calc(100vh-4rem)]"
      >

        <SwiperSlide>
          <img
            src="/1.jpeg"
            className="w-full h-[calc(100vh-4rem)] object-cover"
            alt="Slide 1"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="/2.jpeg"
            className="w-full h-[calc(100vh-4rem)] object-cover"
            alt="Slide 2"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="/4.jpeg"
            className="w-full h-[calc(100vh-4rem)] object-cover"
            alt="Slide 3"
          />
        </SwiperSlide>

      </Swiper>

      <motion.div
        className="absolute bottom-16 sm:bottom-20 left-0 w-full text-center text-white z-10 px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
          Esha Qaisar Technical
        </h1>

        <p className="text-xs sm:text-sm md:text-base mt-2">
          Please Like, Share & Subscribe
        </p>

      </motion.div>

    </div>
  );
};

export default Home;