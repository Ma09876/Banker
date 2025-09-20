import React from 'react';
import HeroImage from '../assets/Images/HeroSectionBackground.webp';
import AutomaticSwiper from './AutomaticSwiper';

const HeroSection = () => {
    return (
        <div className="relative h-screen w-screen overflow-hidden">

            {/* Background Image */}
            <img
                src={HeroImage}
                alt="Hero Section Background"
                className="absolute w-full h-full top-0 left-0 object-cover"
            />
            {/* Overlay */}
            <div className="absolute h-full w-full top-0 left-0 bg-gray-900/60 z-[1]"></div>

            {/* Content */}
            <div className="relative z-[2] flex items-center justify-center h-full w-full px-4 sm:px-6 md:px-12">
                <div
                    className="w-full h-1/2 sm:w-[90%] md:w-[80%] lg:w-[70%] xl:w-[80%] bg-transparent"
                >
                    <AutomaticSwiper />
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
