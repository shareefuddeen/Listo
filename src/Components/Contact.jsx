import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPinIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/solid";

export const Contact = () => {

   const sectionRef = useRef(null);

   useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const items = sectionRef.current.querySelectorAll(".contact-card");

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

    gsap.to(".contact-form", {
      opacity: 1,
      x: 0,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-form",
        start: "top center",
      },
    });

  }, []);

  return (
    <section
      id="contact"
      className="min-h-screen px-6 py-20 lg:px-40 bg-white "
    >
      {/* Intro */}
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-gray-600 mb-1">
          Have an idea or need custom furniture for your home or business? We’re ready to create it.
        </p>
        <h1 className="text-3xl md:text-5xl font-bold text-[#0f3558]">
          Let’s Build Something Amazing
        </h1>
      </div>

      {/* Content Wrapper */}
      <div ref={sectionRef} className="flex flex-col lg:flex-row justify-center items-start gap-12 lg:gap-20">

        {/* Contact Info Cards */}
        <div className="w-full max-w-sm flex flex-col gap-6 mx-auto">
          {[
            { icon: <MapPinIcon className="w-10 h-10" />, text: "123 Furniture St, Accra, Ghana" },
            { icon: <PhoneIcon className="w-10 h-10" />, text: "+233 123 456 789" },
            { icon: <EnvelopeIcon className="w-10 h-10" />, text: "info@furnitureco.com" },
          ].map((item, i) => (
            <div
              key={i}
              className="contact-card opacity-0 translate-y-10 p-6 bg-gray-50 rounded-2xl shadow-md border border-gray-200 flex flex-col items-center 
              hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-[#0f3558]">{item.icon}</div>
              <p className="mt-3 text-gray-700 font-medium text-lg text-center">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <form className="
          contact-form opacity-0 translate-x-20
          w-full max-w-md mx-auto bg-gray-50 p-10 rounded-2xl shadow-lg 
          border border-gray-100 flex flex-col gap-6 hover:shadow-2xl hover:-translate-y-1 
          transition-all duration-300
        ">
          {/* Name */}
          <div className="flex flex-col w-full">
            <label htmlFor="name" className="text-gray-700 font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 
              focus:ring-orange-600 transition-all"
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col w-full">
            <label htmlFor="phone" className="text-gray-700 font-medium mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              placeholder="Enter your phone number"
              className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 
              focus:ring-orange-600 transition-all"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col w-full">
            <label htmlFor="message" className="text-gray-700 font-medium mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows="5"
              placeholder="Write a message..."
              className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 
              focus:ring-orange-600 transition-all"
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="bg-[#0f3558] text-white px-10 py-3 rounded-full font-semibold 
            hover:bg-[#09263f] transition-all shadow-md hover:shadow-xl"
          >
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
};

export default Contact;
