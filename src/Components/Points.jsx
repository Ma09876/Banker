import React, { useRef, useState } from 'react';
import Image from '../assets/Images/Points Image.webp';
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)

const Points = () => {
  const [email, setEmail] = useState('');

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const SubmitHandler = (e) => {
    e.preventDefault();
    setEmail('');
    alert('Email Submitted Successfully!');
  };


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
  })
  return (
    <div className="flex flex-col md:flex-row bg-transparent w-full pt-20 px-4 sm:px-10 md:px-20 pb-12 gap-10 md:gap-16">
      {/* Image Section */}
      <div className="relative w-full md:w-1/2 h-auto" ref={imageRef}>
        <div className="absolute -bottom-20 -right-20 h-80 w-80 bg-gray-100 rounded-full"></div>
        <img src={Image} alt="Picture" className="relative w-full h-auto object-contain" />
      </div>

      {/* Content Section */}
      <div className="relative flex-1 flex flex-col justify-start" ref={contentRef}>
        <h1 className="text-3xl text-black/90 font-semibold">Amortization Computation</h1>
        <p className="text-lg text-black/50 tracking-tight mt-6">
          A small river named Duden flows by their place and supplies it with the necessary regelialia.
        </p>

        {/* Points */}
        <div className="flex flex-col gap-4 mt-8">
          <div className="flex items-center gap-4">
            <i className="ri-check-line text-xl text-green-800"></i>
            <p className="text-lg text-black/50 tracking-tight">Officia quaerat eaque neque</p>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-check-line text-xl text-green-800"></i>
            <p className="text-lg text-black/50 tracking-tight">Lorem ipsum dolor sit amet</p>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-check-line text-xl text-green-800"></i>
            <p className="text-lg text-black/50 tracking-tight">Consectetur adipisicing elit</p>
          </div>
        </div>

        {/* Email input and button */}
        <form onSubmit={SubmitHandler} className="flex flex-col sm:flex-row gap-4 mt-10 w-full max-w-lg">
          <input
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="Enter your email"
            required
            className="flex-1 h-12 bg-white border border-black/20 py-3 px-5 rounded-full text-lg focus:outline-none focus:ring-2 focus:ring-primary-orange"
          />
          <button
            type="submit"
            className="text-md text-white bg-primary-orange rounded-full h-12 px-6 hover:bg-amber-600 active:bg-amber-700 cursor-pointer transition"
          >
            Submit Email
          </button>
        </form>
      </div>
    </div>
  );
};

export default Points;
