// Gallery.jsx
import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image1 from '../assets/Images/Gallery/Image1.webp';
import Image2 from '../assets/Images/Gallery/Image2.webp';
import Image3 from '../assets/Images/Gallery/Image3.webp';
import Image4 from '../assets/Images/Gallery/Image4.webp';
import Image5 from '../assets/Images/Gallery/Image5.webp';
import Image6 from '../assets/Images/Gallery/Image6.webp';
import GalleryImgCard from './GalleryImgCard';


import { useGSAP } from '@gsap/react'
gsap.registerPlugin(ScrollTrigger)




const Gallery = () => {
  const folders = ["All", "EVENTS", "PARTY", "HOLIDAYS"];
  const [now, setNow] = useState("All");

  const GalleryData = [
    { image: Image1, category: "EVENTS" },
    { image: Image2, category: "PARTY" },
    { image: Image3, category: "HOLIDAYS" },
    { image: Image4, category: "EVENTS" },
    { image: Image5, category: "PARTY" },
    { image: Image6, category: "HOLIDAYS" },
    { image: Image3, category: "HOLIDAYS" },
    { image: Image4, category: "EVENTS" },
    { image: Image5, category: "PARTY" },
    { image: Image6, category: "HOLIDAYS" },
    { image: Image1, category: "EVENTS" },
    { image: Image6, category: "HOLIDAYS" },
  ];

  const filteredData = now === "All" ? GalleryData : GalleryData.filter(item => item.category === now);

  const cardsRef = useRef([]);
  cardsRef.current = []; 

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useEffect(() => {
    cardsRef.current.forEach(card => {
      gsap.fromTo(card, {
        scale: 0.8,
        opacity: 0,
      }, {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [now, filteredData]);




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
    <div className="relative w-full mt-28 sm:px-12 md:px-24 lg:px-36 px-5 pb-10">
      <h1 ref={headingRef} className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-orange text-center tracking-tight">
        Gallery
      </h1>

      {/* Category Buttons */}
      <div ref={textRef} className="flex flex-wrap justify-center items-center gap-3 mt-15">
        {folders.map((folder, index) => (
          <button
            key={index}
            onClick={() => setNow(folder)}
            className={`text-xs sm:text-sm uppercase px-4 py-1 rounded-full font-bold transition-colors duration-300 ${now === folder
                ? 'bg-primary-orange text-white'
                : 'bg-gray-200 text-black/65 cursor-pointer hover:bg-primary-orange hover:text-white'
              }`}
          >
            {folder}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div ref={imagesRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-15 justify-items-center">
        {filteredData.map((data, index) => (
          <div key={index} ref={addToRefs} className="w-full max-w-xs">
            <GalleryImgCard data={data} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
