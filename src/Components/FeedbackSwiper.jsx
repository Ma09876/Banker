import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Pagination, Navigation, Autoplay } from 'swiper/modules';

import client1 from '../assets/Images/Team  Members/Person1.webp';
import client2 from '../assets/Images/Team  Members/Person2.webp';
import client3 from '../assets/Images/Team  Members/Person3.webp';
import client4 from '../assets/Images/Team  Members/Person4.webp';

export default function FeedbackSwiper() {
    const heroSectionSlides = [
        {
            image: client1,
            name: 'Rchard Wilson',
            testimonial:
                'The banking experience has been excellent so far. The mobile app is very user-friendly and makes it simple to manage accounts, transfer funds, and track expenses. I especially like the instant notifications for every transaction—it gives me peace of mind knowing my money is secure and always under my control.',
        },
        {
            image: client2,
            name: 'James Solon',
            testimonial:
                'Customer service has been very impressive. When I applied for a loan, the staff guided me clearly through every step and kept the process smooth and transparent. They answered all my queries with patience and professionalism, which made the whole experience stress-free and reliable.',
        },
        {
            image: client3,
            name: 'Michel Barkley',
            testimonial:
                'The bank offers great financial products like savings plans and credit cards with useful benefits. I’ve had a positive experience so far, especially with how secure and responsive their systems are. Faster processing for certain services would make it even better, but overall I feel well taken care of as a customer',
        },
        {
            image: client4,
            name: 'Ilson Madry',
            testimonial:
                'The bank offers great financial products like savings plans and credit cards with useful benefits. I’ve had a positive experience so far, especially with how secure and responsive their systems are. Faster processing for certain services would make it even better, but overall I feel well taken care of as a customer.',
        },
    ];

    return (
        <>
            <Swiper
                slidesPerView={1}
                spaceBetween={30}
                loop={true}
                pagination={{
                    el: '.feedback-pagination',          
                    clickable: true,
                    bulletClass: 'feedback-pagination-bullet',       // custom swiper bullet class
                    bulletActiveClass: 'feedback-pagination-bullet-active', // custom swiper bullet active class
                }}
                autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                }}
                speed={800}
                navigation={false}
                modules={[Pagination, Navigation, Autoplay]}
                className="mySwiper z-99 mt-5"
            >
                {heroSectionSlides.map((slide, index) => (
                    <SwiperSlide className='block relative' key={index}>
                        <div className="flex flex-col items-center w-full cursor-pointer bg-transparent py-8">
                            <p className="text-[23px] md:text-[26px] text-center text-black/60 font-light tracking-tight">
                                {slide.testimonial}
                            </p>
                            <div className='flex justify-center items-center gap-5 mt-15'>
                                <img src={slide.image} className='block h-12 rounded-full' alt="Client Picture" />
                                <h1 className='block relative text-lg tracking-tight text-black/40 font-semibold'>{slide.name}</h1>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            
            {/* Pagination container for bullets */}
            <div className="feedback-pagination flex justify-center mt-15 "></div>

        </>
    );
}
