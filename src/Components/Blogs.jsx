import React, { useRef } from 'react';
import image1 from '../assets/Images/Slide1.webp';
import image2 from '../assets/Images/Slide2.webp';
import image3 from '../assets/Images/Slide3.webp';



import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)

const Blogs = () => {
  const blogs = [
    {
      image: image1,
      title: 'A Basic Guide to Starting a Franchise in the Philippines',
      author: 'Ham Brook',
      date: 'Jan 18, 2018',
      category: 'News',
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.',
    },
    {
      image: image2,
      title: 'A Basic Guide to Starting a Franchise in the Philippines',
      author: 'Ham Brook',
      date: 'Jan 18, 2018',
      category: 'News',
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.',
    },
    {
      image: image3,
      title: 'A Basic Guide to Starting a Franchise in the Philippines',
      author: 'Ham Brook',
      date: 'Jan 18, 2018',
      category: 'News',
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.',
    },
  ];


  const cardsRef = useRef([]);
  const headingRef = useRef();
  cardsRef.current = [];

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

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

    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(card, {
        y: 50,
        opacity: 0,
      }, {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        delay: i * 0.3, 
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    });

  })
  return (
    <div className="relative w-full mt-24 sm:px-12 md:px-18 px-5 pb-20">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-orange text-center tracking-tight">
        Blogs
      </h1>

      <div ref={addToRefs} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12 w-full mx-auto">
        {blogs.map((blog, index) => (
          <div
            key={index}
            className="cursor-pointer"
            role="article"
            tabIndex={0}
            aria-label={blog.title}
          >
            <img src={blog.image} alt={`Thumbnail of ${blog.title}`} className="w-full rounded-md" />
            <h2 className="text-xl text-black/90 leading-tight mt-5">{blog.title}</h2>

            <div className="flex items-center gap-3 mt-3 text-black/30 text-sm">
              <p>{blog.author}</p>
              <div className="h-1 w-1 rounded-full bg-black/30"></div>
              <p>{blog.date}</p>
              <div className="h-1 w-1 rounded-full bg-black/30"></div>
              <p className="text-primary-orange">{blog.category}</p>
            </div>

            <p className="text-lg text-black/50 tracking-tight mt-5">{blog.description}</p>

            <p className="text-lg text-primary-orange tracking-tight mt-5 hover:underline">
              Continue Reading
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
