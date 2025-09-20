import React, { useRef } from 'react';
import wallet from '../assets/Images/wallet.svg';
import creditCard from '../assets/Images/creditCard.svg';
import cart from '../assets/Images/cart.svg';
import FeatureCard from './FeatureCard';
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)

const Features = () => {

 
  const data = [
    {
      image: wallet,
      title: 'Money Savings',
      content:
        'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    },
    {
      image: cart,
      title: 'Online Shoppings',
      content:
        'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    },
    {
      image: creditCard,
      title: 'Credit / Debit Cards',
      content:
        'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    },
  ];


  const cardsRef = useRef([]);
  cardsRef.current = [];

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useGSAP(() => {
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
    <div className="relative w-full pt-24 pb-20 px-4 sm:px-12 md:px-20 lg:px-32">
      <div ref={addToRefs} className="flex flex-col sm:flex-row justify-between gap-10 sm:gap-20 max-w-[1200px] mx-auto">
        {data.map((item, index) => (
          <FeatureCard key={index} data={item} />
        ))}
      </div>
    </div>
  );
};

export default Features;
