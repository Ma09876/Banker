import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules'; 

import 'swiper/css';
import 'swiper/css/navigation';

import Image1 from '../assets/Images/Slide1.webp'
import Image2 from '../assets/Images/Slide2.webp'
import Image3 from '../assets/Images/Slide3.webp'

const HowSwiper = () => {
  const swiperOneRef = useRef(null);
  const swiperTwoRef = useRef(null);

  const handleNext = () => {
    if (swiperOneRef.current) swiperOneRef.current.slideNext();
    if (swiperTwoRef.current) swiperTwoRef.current.slideNext();
  };

  const handlePrev = () => {
    if (swiperOneRef.current) swiperOneRef.current.slidePrev();
    if (swiperTwoRef.current) swiperTwoRef.current.slidePrev();
  };

  return (
    <>



      <div className='flex flex-col md:flex-row  relative min-h-100 mt-10 sm:pb-0 pb-25'>
        {/* Navigation Buttons */}
        <div className='flex flex-row justify-center items-end sm:items-center z-20 absolute h-full top-0 sm:left-1/2 right-0 sm:-translate-x-1/2'>
          <button className='block relative text-2xl text-white bg-primary-orange hover:bg-orange-500 cursor-pointer h-15 w-16 rounded-tl-md rounded-bl-md ' onClick={handlePrev}>
            <i className="ri-arrow-left-long-line"></i>
          </button>
          <button className='block relative text-2xl text-white bg-primary-orange hover:bg-orange-500 cursor-pointer h-15 w-16 rounded-tr-md rounded-br-md ' onClick={handleNext}>
            <i className="ri-arrow-right-long-line"></i>
          </button>
        </div>


        <Swiper
          onSwiper={(swiper) => (swiperOneRef.current = swiper)}
          slidesPerView={1}
          loop={true}
          speed={800}
          modules={[Navigation]} 
          className="mySwiperOne"
        >

          {/* SLIDE 1 */}
          <SwiperSlide className='block relative h-full box-border'>
            <img src={Image1} alt="Slide 1" className='block relative h-full w-full' />
          </SwiperSlide>

          {/* SLIDE 2 */}
          <SwiperSlide className='block relative h-full box-border'>
            <img src={Image2} alt="Slide 1" className='block relative h-full w-full' />
          </SwiperSlide>

          {/* SLIDE 3 */}
          <SwiperSlide className='block relative h-full box-border'>
            <img src={Image3} alt="Slide 1" className='block relative h-full w-full' />
          </SwiperSlide>

        </Swiper>

        <Swiper
          onSwiper={(swiper) => (swiperTwoRef.current = swiper)}
          slidesPerView={1}
          loop={true}
          speed={800}
          modules={[Navigation]}
          className="mySwiperTwo"
        >

          {/* SLIDE 1 */}
          <SwiperSlide className='block relative overflow-hidden'>
            <div className='flex flex-col justify-center md:pt-0 pt-20 relative h-full w-full bg-white pr-10 pl-0 md:pl-30'>
              <h1 className='block relative text-4xl w-[50%] text-primary-orange font-bold'>01. Online Applications</h1>
              <p className='block text-lg text-black/50 tracking-tight mt-8'>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
              <button className='block relative text-md text-white  h-12 rounded-full mt-10 hover:bg-orange-500 active:bg-orange-600 bg-primary-orange w-40 cursor-pointer'>Learn More</button>
            </div>
          </SwiperSlide>


          {/* SLIDE 2 */}
          <SwiperSlide className='block relative overflow-hidden'>
            <div className='flex flex-col justify-center md:pt-0 pt-20 relative h-full w-full bg-white pr-10 pl-0 md:pl-30'>
              <h1 className='block relative text-4xl w-[50%] text-primary-orange font-bold'>02. Get an approval</h1>
              <p className='block text-lg text-black/50 tracking-tight mt-8'>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
              <button className='block relative text-md text-white  h-12 rounded-full mt-10 hover:bg-orange-500 active:bg-orange-600 bg-primary-orange w-40 cursor-pointer'>Learn More</button>
            </div>
          </SwiperSlide>


          {/* SLIDE 3 */}
          <SwiperSlide className='block relative overflow-hidden'>
            <div className='flex flex-col justify-center md:pt-0 pt-20 relative h-full w-full bg-white pr-10 pl-0 md:pl-30'>
              <h1 className='block relative text-4xl w-[50%] text-primary-orange font-bold'>03. Card delivery</h1>
              <p className='block text-lg text-black/50 tracking-tight mt-8'>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
              <button className='block relative text-md text-white  h-12 rounded-full mt-10 hover:bg-orange-500 active:bg-orange-600 bg-primary-orange w-40 cursor-pointer'>Learn More</button>
            </div>
          </SwiperSlide>

        </Swiper>
      </div>
    </>
  );
};

export default HowSwiper;
