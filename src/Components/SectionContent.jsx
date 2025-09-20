import React, { useRef } from 'react';
import Image from '../assets/Images/AboutUs.webp';

import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)

const SectionContent = () => {

  const content1Ref = useRef()
  const content2Ref = useRef()
  const imagesRef = useRef()

  useGSAP(() => {

    gsap.fromTo(content1Ref.current, {
      y: 50,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: content1Ref.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.fromTo(content2Ref.current, {
      y: 50,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: content2Ref.current,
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
    <div className="relative w-full mt-24 px-4 sm:px-12 md:px-20 lg:px-32 py-10">
      <div className="flex flex-col md:flex-row gap-10 md:gap-16 w-full">
        {/* Image Section */}
        <div ref={imagesRef} className="relative w-full md:w-1/2 h-auto">
          <div className="absolute -bottom-20 -right-20 h-80 w-80 -z-1 bg-gray-100 rounded-full"></div>
          <img
            src={Image}
            alt="Picture"
            className="relative w-full h-auto object-contain"
          />
        </div>

        {/* Content Section */}
        <div className="flex-1 flex flex-col justify-center">
          <div ref={content1Ref} className="flex gap-5 items-start">
            <i className="ri-brain-line text-primary-orange text-6xl mt-2"></i>
            <div>
              <h1 className="text-2xl md:text-3xl text-black/90">Bank Loan</h1>
              <p className="text-base md:text-lg text-black/50 tracking-tight mt-2">
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts.
              </p>
              <p className="text-base md:text-lg text-primary-orange tracking-tight mt-3 cursor-pointer hover:underline">
                Learn More
              </p>
            </div>
          </div>

          <div ref={content2Ref} className="flex gap-5 items-start mt-10">
            <i className="ri-bank-line text-primary-orange text-6xl mt-2"></i>
            <div>
              <h1 className="text-2xl md:text-3xl text-black/90">Banking Consultation</h1>
              <p className="text-base md:text-lg text-black/50 tracking-tight mt-2">
                Separated they live in Bookmarksgrove right at the coast of the
                Semantics, a large language ocean.
              </p>
              <p className="text-base md:text-lg text-primary-orange tracking-tight mt-3 cursor-pointer hover:underline">
                Learn More
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionContent;
