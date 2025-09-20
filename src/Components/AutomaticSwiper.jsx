import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Pagination, Navigation, Autoplay } from 'swiper/modules';

export default function AutomaticSwiper() {
  const heroSectionSlides = [
    {
      title: 'BANKING SOLUTIONS',
    },
    {
      title: 'FINANCING SOLUTIONS',
    },
    {
      title: 'SAVINGS SOLUTIONS',
    },
  ];

  return (
    <Swiper
      slidesPerView={1}
      spaceBetween={30}
      loop={true}
      pagination={{
        clickable: true,
      }}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
      }}
      speed={800}
      navigation={false}
      modules={[Pagination, Navigation, Autoplay]} 
      className="mySwiper z-99"
    >
      {heroSectionSlides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div className="flex justify-center items-center flex-col bg-transparent h-full w-full cursor-pointer px-4 sm:px-8 md:px-12">
            {/* Responsive Title */}
            <h1 className="relative text-white font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl text-center">
              {slide.title}
            </h1>
            {/* Responsive Paragraph */}
            <p className="mt-4 max-w-xl text-white/90 text-center text-sm sm:text-base md:text-lg lg:text-xl font-light tracking-tight">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Velit tempore quam voluptas.
              Reprehenderit nihil inventore dolores? Hic, sunt id ab ducimus soluta doloremque, facere nobis commodo?
            </p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
