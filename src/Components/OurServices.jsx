import React, { useRef } from 'react';
import wallet from '../assets/Images/wallet.svg';
import creditCard from '../assets/Images/creditCard.svg';
import cart from '../assets/Images/cart.svg';
import ServiceCard from './ServiceCard';
import Income from '../assets/Images/Income.svg';
import Insurance from '../assets/Images/Insurance.svg';
import Finance from '../assets/Images/Finance.svg';

import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)

const OurServices = () => {
  const data = [
    {
      image: wallet,
      title: 'Money Savings',
      content: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    },
    {
      image: cart,
      title: 'Online Shoppings',
      content: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    },
    {
      image: creditCard,
      title: 'Credit / Debit Cards',
      content: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    },
    {
      image: Income,
      title: 'Income Monitoring',
      content: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    },
    {
      image: Insurance,
      title: 'Insurance Consulting',
      content: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    },
    {
      image: Finance,
      title: 'Financial Management',
      content: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    },
  ];



  const cardsRef = useRef([]);
  cardsRef.current = [];

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const headingRef = useRef()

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
    cardsRef.current.forEach(card => {
      gsap.fromTo(card, {
        y: 50,
        opacity: 0,
      }, {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    });
  })
  return (
    <div className="relative w-full mt-24 px-5 sm:px-12 md:px-20 lg:px-32 py-20 bg-gray-100">
      <h1  ref={headingRef} className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-orange text-center tracking-tight">
        Our Services
      </h1>

      <div ref={addToRefs} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-16 mt-20 max-w-7xl mx-auto">
        {data.map((item, index) => (
          <ServiceCard key={index} data={item} />
        ))}
      </div>
    </div>
  );
};

export default OurServices;
