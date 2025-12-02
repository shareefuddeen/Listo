import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import img1 from "../Images/48465.webp";
import img2 from "../Images/pillow-sofa.webp";
import img3 from "../Images/vertical-shot-wooden-chair-white.webp";
import img4 from "../Images/5926070.webp";
import arrow from "../Images/arrow_upload_ready_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg";

gsap.registerPlugin(ScrollTrigger);

const Product = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const items = sectionRef.current.querySelectorAll(".product-card");

    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.2,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%",
      },
    });
  }, []);

  const products = [
    { src: img1, title: "Modern Sofa Set" },
    { src: img2, title: "Minimalist Coffee Table" },
    { src: img3, title: "Classic Wooden Chair" },
    { src: img4, title: "Luxury Bedroom Drawer" },
  ];

  return (
    <section
      id="Products"
      ref={sectionRef}
      className="min-h-screen  flex flex-col justify-center items-center mt-12 px-6 lg:px-20"
    >
      {/* HEADER */}
      <div className="text-center mb-14 fade-up">
        <h3 className="text-sm tracking-widest uppercase text-[#0f3558] font-bold">
          Our Products
        </h3>
        <h1 className="text-3xl md:text-5xl font-bold text-[#0f3558] mt-2">
          Beautifully Crafted Furniture
        </h1>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Explore our collection of high-quality, handcrafted pieces built to
          elevate your living and working spaces.
        </p>
      </div>

      {/* PRODUCT GRID */}
      <div className="grid lg:grid-cols-2 lg:grid-rows-2 gap-12 w-full max-w-7xl">
        {products.map((item, i) => (
          <div
            key={i}
            className="product-card opacity-0 translate-y-[10em] relative w-full rounded-xl overflow-hidden lg:h-[58vh] h-[45vh] shadow-xl"
          >
            {/* IMAGE */}
            <img
              src={item.src}
              alt="product-image"
              loading="lazy"
              className="w-full h-full object-cover brightness-75 hover:brightness-50 hover:scale-110 transition-all duration-[900ms]"
            />

            {/* ARROW */}
            <img
              src={arrow}
              alt="arrow"
              loading="lazy"
              className="w-10 h-10 absolute top-3 right-3 opacity-80 hover:opacity-100 transition"
            />

            {/* TITLE OVERLAY */}
            <h4 className="absolute bottom-3 left-3 text-3xl md:text-4xl text-white font-bold drop-shadow-lg">
              {item.title}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Product;
