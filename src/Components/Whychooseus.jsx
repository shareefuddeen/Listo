import {
  CheckIcon,
  WrenchScrewdriverIcon,
  SwatchIcon,
  BanknotesIcon,
  TruckIcon,
} from "@heroicons/react/24/solid";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Choose = () => {

  const sectionRef = useRef(null);

   useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const items = sectionRef.current.querySelectorAll(".service-card");

    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.2,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });
  }, []);

  const items = [
    { icon: <CheckIcon className="w-8 h-8 text-[#0f3558]" />, text: "High-quality wood & eco-friendly materials" },
    { icon: <WrenchScrewdriverIcon className="w-8 h-8 text-[#0f3558]" />, text: "Skilled craftsmen with years of experience" },
    { icon: <SwatchIcon className="w-8 h-8 text-[#0f3558]" />, text: "Custom designs built to your taste" },
    { icon: <BanknotesIcon className="w-8 h-8 text-[#0f3558]" />, text: "Affordable pricing with premium finishing" },
    { icon: <TruckIcon className="w-8 h-8 text-[#0f3558]" />, text: "Fast delivery & professional installation" },
  ];

  return (
    <section ref={sectionRef} className="w-full py-24 flex flex-col items-center bg-white">
      
      <h1 className="text-3xl md:text-5xl font-bold text-[#0f3558] mb-12 text-center">
        Why Choose Us?
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 w-[90%] max-w-6xl">
        {items.map((item, index) => (
          <div
            
            key={index}
            className="
              service-card
              opacity-0
              translate-y-20
              group
              bg-white shadow-md rounded-xl p-6 
              border border-gray-100 
              hover:shadow-xl hover:-translate-y-2 
              transition-all duration-300
              flex flex-col items-center text-center
            "
          >
            <div className="
              w-16 h-16 flex items-center justify-center rounded-full 
              bg-gray-100 group-hover:bg-[#0f3558] transition
            ">
              {React.cloneElement(item.icon, {
                className: "w-8 h-8 text-[#0f3558] group-hover:text-white transition"
              })}
            </div>

            <p className="mt-4 text-gray-700 text-lg font-medium leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Choose;
