import Hero from "./Components/Hero"
import About from "./Components/About"
import Services from "./Components/Services"
import Navbar from "./Components/Navbar"
import Product from "./Components/Product"
import Choose from "./Components/Whychooseus.jsx"
import Contact from "./Components/Contact.jsx"
import Footer from "./Components/Footer.jsx"
import LenisProvider from "./LenisProvider";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useEffect } from "react";
import gsap from "gsap"


function App() {

  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger)

    ScrollTrigger.create({
      trigger:".panel",
      start:"top top",
      onEnter:()=>{
        const nav = document.querySelector(".nav")
        nav?.classList.add("isnav")
      },
      onLeaveBack: ()=>{
        const nav = document.querySelector(".nav")
        nav?.classList.remove("isnav")
      }
    })
  },[])

  return (
    <div className="panel ">
      <LenisProvider />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Product />
      <Choose />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
