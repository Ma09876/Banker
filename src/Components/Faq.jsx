import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const Faq = () => {
  const headingRef = useRef();
  const cardsRef = useRef([]);
  cardsRef.current = [];

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useGSAP(() => {

    gsap.fromTo(
      headingRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );


    cardsRef.current.forEach((card) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  });

  const faqsList = [
    {
      q: "Can I accept both Paypal and Stripe?",
      a: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
    },
    {
      q: "Where are you from?",
      a: "Voluptatum nobis obcaecati perferendis dolor totam unde dolores quod maxime corporis officia et. Distinctio assumenda minima maiores.",
    },
    {
      q: "What available is refund period?",
      a: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
    },
    {
      q: "What is your opening time?",
      a: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
    },
     {
      q: "What available is refund period?",
      a: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
    },
    {
      q: "What is your opening time?",
      a: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
    },
  ];

  return (
    <div className="block relative w-full sm:px-38 px-5 pb-20 pt-20 bg-gray-100">
      <h1
        ref={headingRef}
        className="block relative text-[40px] tracking-tight text-center font-bold text-primary-orange"
      >
        Frequently Asked Questions
      </h1>

      <div className="mt-14 gap-x-20 gap-y-10 sm:grid sm:grid-cols-2 lg:grid-cols-2">
        {faqsList.map((item, idx) => (
          <div className="space-y-3 mt-5" key={idx} ref={addToRefs}>
            <h4 className="text-2xl text-black font-normal">{item.q}</h4>
            <p className="text-gray-500 text-lg font-light">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq;
