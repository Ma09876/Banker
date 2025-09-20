import React, { useRef } from 'react';
import HowSwiper from './HowSwiper';
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)


const HowItWorks = () => {


  const headingRef = useRef()
  const textRef = useRef()
  const imagesRef = useRef()

  useGSAP(() => {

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

    gsap.fromTo(imagesRef.current, {
      y: 50,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: imagesRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });
  })
  return (
    <div className="relative w-full mt-28 sm:px-24 px-5 pb-10 pt-20">
      <h1 ref={headingRef} className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-orange text-center tracking-tight">
        How It Works
      </h1>
      <p ref={textRef} className="text-base sm:text-lg md:text-xl w-full max-w-3xl mx-auto text-black/60 font-light tracking-tight mt-3 text-center">
        A small river named Duden flows by their place and supplies it with the necessary regelialia.
      </p>

      <div ref={imagesRef} className="mt-12">
        <HowSwiper />
      </div>

    </div>
  );
};

export default HowItWorks;
