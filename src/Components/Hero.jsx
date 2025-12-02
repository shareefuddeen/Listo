import React, { useEffect, useRef } from "react";
import image from "../Images/chic-modern-luxury-aesthetics-style-living-room-gray-tone.webp";
import gsap from "gsap";

const Hero = () => {
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    gsap.set(imageRef.current, { opacity: 1, visibility: "visible" });

    gsap.timeline()
    .to(overlayRef.current,{
      height:0,
      ease: "power2.out",
      duration: 1.6,
    })
      .to(imageRef.current, {
        opacity: 1,
        scale: 1,
        duration: 6,
        ease: "power2.out"
      },"-=1")
      .to(contentRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power2.out"
      }, "-=5");
  }, []);

  return (
    <section className="overflow-hidden -mt-20 min-h-[110vh] relative flex items-center justify-center px-6 py-16">
      <div ref={overlayRef} className="bottom-0 bg-[#0f3558] left-0 z-60 absolute w-full h-full"></div>
      {/* Background Image */}
      <img
        ref={imageRef}
        src={image}
        alt="Furniture"
        className="absolute inset-0 w-full h-full object-cover opacity-0 scale-125"
      />


      {/* Content */}
      <div
        ref={contentRef}
        className="opacity-0 translate-y-[6em]
          relative max-w-2xl text-white 
          bg-white/10 backdrop-blur-xl 
          p-6 sm:p-10 lg:p-14 
          rounded-2xl shadow-2xl
          border border-white/20
          sm:mx-auto 
        "
      >
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight font-serif tracking-tight ">
          Luxury Furniture Crafted for Timeless Living
        </h1>

        <p className="mt-4 sm:mt-6 text-gray-100 text-base sm:text-lg leading-relaxed">
          Experience elegance and comfort like never before. Our handcrafted designs
          elevate your living space with premium materials and unmatched artistry.
        </p>
      </div>
    </section>
  );
};

export default Hero;
