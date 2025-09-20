import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)

const Pricings = () => {

  const headingRef = useRef()
  const textRef = useRef()
  const imagesRef = useRef()
  const card1Ref = useRef()
  const card2Ref = useRef()
  const card3Ref = useRef()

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

   gsap.fromTo(card1Ref.current, {
      y: 50,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: card1Ref.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.fromTo(card2Ref.current, {
      y: 50,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: card2Ref.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.fromTo(card3Ref.current, {
      y: 50,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: card3Ref.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });
  })
  return (
    <div className="relative w-full mt-24 sm:px-12 md:px-20 lg:px-32 py-20 bg-gray-100">
      <h1 ref={headingRef} className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-orange text-center tracking-tight">
        Pricing
      </h1>

      <div className="flex flex-col md:flex-row items-center md:items-start md:justify-between gap-10 md:gap-6 mt-16 max-w-7xl mx-auto">
        {/* Card 1 - Basic */}
        <div  ref={card1Ref} className="flex flex-col items-center w-full max-w-xs min-h-[350px] py-10 bg-white rounded-md shadow-sm">
          <h1 className="text-2xl text-black/80">Basic</h1>
          <div className="flex justify-center items-end mt-4 gap-2">
            <h1 className="text-primary-orange text-5xl">$47</h1>
            <p className="text-lg text-black/25">7 years</p>
          </div>

          <div className="w-4/5 mt-10 space-y-4">
            <div className="flex items-center gap-4">
              <i className="ri-check-line text-xl text-green-800"></i>
              <p className="text-lg text-black/50">Officia quaerat eaque neque</p>
            </div>
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <i className="ri-check-line text-xl text-black/20"></i>
                <p className="text-lg text-black/20">Feature not available</p>
              </div>
            ))}
          </div>

          <button className="mt-12 text-white bg-gray-500 hover:bg-gray-600 active:bg-gray-700 rounded-full h-12 w-40 cursor-pointer transition">
            Buy Now
          </button>
        </div>

        {/* Card 2 - Premium */}
        <div ref={card2Ref} className="flex flex-col items-center w-full max-w-xs min-h-[350px] py-10 bg-white rounded-md shadow-2xl shadow-black/30">
          <h1 className="text-2xl text-black/80">Premium</h1>
          <div className="flex justify-center items-end mt-4 gap-2">
            <h1 className="text-primary-orange text-5xl">$200</h1>
            <p className="text-lg text-black/25">7 years</p>
          </div>

          <div className="w-4/5 mt-10 space-y-4">
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <i className="ri-check-line text-xl text-green-800"></i>
                <p className="text-lg text-black/50">Feature description {idx + 1}</p>
              </div>
            ))}
            <div className="flex items-center gap-4">
              <i className="ri-check-line text-xl text-black/20"></i>
              <p className="text-lg text-black/20">Feature not available</p>
            </div>
          </div>

          <button className="mt-10 text-white bg-primary-orange hover:bg-orange-500 active:bg-orange-600 rounded-full h-12 w-40 cursor-pointer transition">
            Buy Now
          </button>
        </div>

        {/* Card 3 - Professional */}
        <div ref={card3Ref} className="flex flex-col items-center w-full max-w-xs min-h-[350px] py-10 bg-white rounded-md shadow-sm">
          <h1 className="text-2xl text-black/80">Professional</h1>
          <div className="flex justify-center items-end mt-4 gap-2">
            <h1 className="text-primary-orange text-5xl">$750</h1>
            <p className="text-lg text-black/25">7 years</p>
          </div>

          <div className="w-4/5 mt-10 space-y-4">
            {[...Array(5)].map((_, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <i className="ri-check-line text-xl text-green-800"></i>
                <p className="text-lg text-black/50">Feature description {idx + 1}</p>
              </div>
            ))}
          </div>

          <button className="mt-12 text-white bg-gray-500 hover:bg-gray-600 active:bg-gray-700 rounded-full h-12 w-40 cursor-pointer transition">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pricings;
