import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import img1 from "../Images/lotus-design-n-print-0sDzRgrN_pI-unsplash.webp";
import img2 from "../Images/kari-shea-ItMggD0EguY-unsplash.webp";
import img3 from "../Images/ryan-riggins-9v7UJS92HYc-unsplash.webp";
import img4 from "../Images/modern-interior-with-wardrobe-chair.webp";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const elements = sectionRef.current.querySelectorAll(".fade-up");

    gsap.to(elements, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power2.out",
      stagger: 0.15,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top center",
      },
    });
  }, []);

  return (
    <section
      id="Services"
      ref={sectionRef}
      className="min-h-screen py-6  px-6 md:px-12 lg:px-20 bg-white flex flex-col lg:flex-row gap-16 items-center"
    >
      {/* LEFT CONTENT */}
      <div className="w-full lg:w-1/2 fade-up opacity-0 translate-y-[10em]">
        <h3 className="text-xs md:text-sm tracking-widest uppercase text-[#0f3558] font-bold mb-6">
          What We Do (Services)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {[
            {
              number: "1",
              title: "Custom Furniture Design",
              desc: "Unique pieces tailored to your style, space, and preferences.",
            },
            {
              number: "2",
              title: "Home & Office Furniture",
              desc: "Premium chairs, cabinets, beds & more built for durability.",
            },
            {
              number: "3",
              title: "Furniture Repair & Remodeling",
              desc: "Expert restoration to bring old furniture back to life.",
            },
            {
              number: "4",
              title: "Interior Woodwork",
              desc: "Wardrobes, wall panels & wooden installations for your home.",
            },
          ].map((item, i) => (
            <div key={i} className="fade-up opacity-0 translate-y-[10em]">
              <h1 className="text-4xl font-bold text-[#0f3558]">{item.number}</h1>
              <h1 className="text-xl font-semibold mt-1">{item.title}</h1>
              <p className="text-gray-600 tracking-wide mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT IMAGES */}
      <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 sm:gap-6">
        {[img1, img2, img3, img4].map((src, i) => (
          <div
            key={i}
            className={`w-full overflow-hidden rounded-xl bg-black fade-up opacity-0 translate-y-[10em] ${
              i % 2 === 0 ? "h-40 sm:h-48 lg:h-44" : "h-56 sm:h-64 lg:h-60"
            }`}
          >
            <img
              src={src}
              loading="lazy"
              alt="service images"
              className="w-full h-full object-cover hover:scale-110 transition-all duration-700"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
