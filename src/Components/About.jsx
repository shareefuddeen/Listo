import React, { useEffect, useRef } from "react";
import aboutImg from "../Images/3d-rendering-beautiful-luxury-bedroom-suite-hotel-with-tv.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutUs = () => {
  const imageRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Fade + slight rise on load
    gsap.from(imageRef.current, {
      opacity: 1,
      y: 40,
      duration: 1.2,
      ease: "power2.out",
    });

    // Parallax scroll effect
    gsap.to(imageRef.current, {
      y: -260, 
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",   
        end: "bottom top",     
        scrub: true,           
        },
    });
  }, []);

  return (
    <section id="About" className="w-full py-40 bg-white flex justify-center">
      <div
        ref={containerRef}
        className="w-[90%] max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-14 items-center"
      >
        {/* IMAGE */}
        <div className="relative">
          <div className="overflow-hidden " ref={imageRef}>
            <img
              loading="lazy"              
              src={aboutImg}
              alt="Furniture work"
              className="w-full opacity-100 rounded-md h-[420px] object-cover will-change-transform"
            />
          </div>
        </div>

        {/* TEXT */}
        <div>
          <h3 className="text-sm tracking-widest uppercase text-[#0f3558] font-semibold mb-3">
            About Us
          </h3>

          <h1 className="text-6xl text-[#0f3558] md:text-5xl font-bold leading-tight">
            Crafting Furniture That<br />
            Brings Spaces to Life
          </h1>

          <p className="mt-6 font-bold text-gray-600 text-lg leading-relaxed">
            We believe furniture should be more than just functional — it should
            tell a story. We specialize in creating custom-built, high-quality
            furniture pieces that bring warmth, style, and personality into your
            home or office.
          </p>

          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            From custom wardrobes and tables to full interior furnishing
            projects, we bring ideas to life with care, innovation, and
            craftsmanship.
          </p>

          <button className="mt-8 px-8 py-3 bg-[#0f3558] text-white text-lg rounded-md shadow-lg hover:scale-95 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
