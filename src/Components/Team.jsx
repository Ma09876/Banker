import React, { useRef } from 'react'
import TeamCard from './TeamCard'
import Person1 from '../assets/Images/Team  Members/Person1.webp'
import Person2 from '../assets/Images/Team  Members/Person2.webp'
import Person3 from '../assets/Images/Team  Members/Person3.webp'
import Person4 from '../assets/Images/Team  Members/Person4.webp'
import Person5 from '../assets/Images/Team  Members/Person5.webp'
import Person6 from '../assets/Images/Team  Members/Person6.webp'
import Person7 from '../assets/Images/Team  Members/Person7.webp'
import Person8 from '../assets/Images/Team  Members/Person8.webp'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)



const Team = () => {
  const data = [
    { image: Person1, name: "Chris Stewart", role: "ACCOUNTANT" },
    { image: Person2, name: "Dave Simpson", role: "Marketing Manager" },
    { image: Person3, name: "Ben Thompson", role: "Accountant" },
    { image: Person4, name: "Kyla Stewart", role: "Accountant" },
    { image: Person5, name: "Kaiara Spencer", role: "Accountant" },
    { image: Person6, name: "Dave Simpson", role: "Bank Teller" },
    { image: Person7, name: "Ben Thompson", role: "Bank Teller" },
    { image: Person8, name: "Chris Stewart", role: "Bank Teller" },
  ];




  const headingRef = useRef()
  const textRef = useRef()
  const imagesRef  = useRef()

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
    <div className="relative w-full mt-24 px-4 sm:px-12 md:px-20 pb-10">
      <h1 ref={headingRef} className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-orange text-center tracking-tight">
        Meet Team
      </h1>
      <p ref={textRef} className="text-base sm:text-lg md:text-xl text-black/60 font-light tracking-tight mt-3 w-full max-w-3xl mx-auto text-center">
        A small river named Duden flows by their place and supplies it with the necessary regelialia.
      </p>

      <div ref={imagesRef} className="flex flex-wrap justify-center gap-x-4 gap-y-10 mt-12 max-w-7xl mx-auto">
        {data.map((member, index) => (
          <TeamCard key={index} data={member} />
        ))}
      </div>
    </div>
  );
};

export default Team;

