import React, { useRef } from 'react';
import Image from '../assets/Images/AboutUs.webp';
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)

const AboutUs = () => {
  const headingRef = useRef()
  const textRef = useRef()
  const imageRef = useRef()
  const contentRef = useRef()
  useGSAP(() => {
    gsap.fromTo(imageRef.current, {
      y: 50,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.fromTo(contentRef.current, {
      y: 50,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: contentRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.fromTo(headingRef.current, {
      y: 50,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.fromTo(textRef.current, {
      y: 50,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });
  })
  return (
    <div className="relative w-full mt-24 px-4 sm:px-12 md:px-20 lg:px-20 pb-20">
      {/* Section Title */}
      <h1 ref={headingRef} className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-orange text-center tracking-tight">
        About Us
      </h1>

      {/* Subtitle */}
      <p ref={textRef} className="text-base sm:text-lg md:text-xl text-black/60 font-light tracking-tight w-full max-w-3xl mx-auto mt-3 text-center">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus minima neque tempora reiciendis.
      </p>

      {/* Content with image and text side by side on md+ and stacked on mobile */}
      <div className="flex flex-col md:flex-row gap-10 md:gap-20 mt-12 max-w-6xl mx-auto">
        {/* Image Section */}
        <div ref={imageRef} className="relative w-full md:w-1/2 h-auto">
          <div className="absolute -bottom-20 -right-20 h-80 w-80 bg-gray-100 rounded-full -z-1"></div>
          <img src={Image} alt="About Us" className="relative w-full h-auto object-contain" />
        </div>

        {/* Text Section */}
        <div ref={contentRef} className="flex flex-col justify-start flex-1">
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-black/90">
            We Solve Your Financial Problem
          </h1>
          <p className="text-base sm:text-lg text-black/50 tracking-tight mt-6">
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.
          </p>
          <p className="text-base sm:text-lg text-black/50 tracking-tight mt-4">
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
