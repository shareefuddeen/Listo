import React, { useState } from "react";


const Navbar = () => {
  const [isClicked, setIsClicked] = useState(false);
  return (
    <nav className="w-full nav p-4 bg-transparent text-white nav z-50 sticky top-0 gap-[22vw] mt-0 flex justify-center items-center">
            <a href="/">
            <h4 className="syncopate-bold text-4xl font-extrabold flex items-center">
            Listo
            <span className="text-teal-500 text-6xl font-extrabold relative ">
                <span className="absolute -top-6 -right-2 text-orange-600 opacity-60 text-lg">•</span>
            </span>
        </h4>
      </a>
      <div>
        <ul className="hidden lg:flex justify-between items-center ">
          <div className="flex justify-between items-center gap-[6vw]">
            <li ><a className="mask-link" data-text="About" href="#About"><span className="mask-link__text font-jakarta">About</span></a> </li>
            <li ><a className="mask-link" data-text="Products" href="#Products"><span className="mask-link__text font-jakarta">Products</span></a> </li>
            <li ><a className="mask-link" data-text="services" href="#Services"><span className="mask-link__text font-jakarta">services</span></a> </li>
          </div>        
        </ul>
      </div>
      <div>
            <li className="list-none hidden lg:flex"><a href="#contact" className="px-4 group py-2 bg-orange-400 hover:bg-orange-500 transition shadow-lg gap-1 cursor-pointer text-white rounded-full flex font-jakarta justify-center items-center">contact us<svg 
            fill="currentColor"
      className="w-6 h-6 group-hover:translate-x-1 transition"
      viewBox="0 0 32 32" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <g data-name="Layer 2" id="Layer_2">
        <path d="M22,9a1,1,0,0,0,0,1.42l4.6,4.6H3.06a1,1,0,1,0,0,2H26.58L22,21.59A1,1,0,0,0,22,23a1,1,0,0,0,1.41,0l6.36-6.36a.88.88,0,0,0,0-1.27L23.42,9A1,1,0,0,0,22,9Z"/>
      </g>
    </svg></a></li>
          </div>  
        <div className="lg:hidden block" onClick={() => setIsClicked(!isClicked)}>
          {
          isClicked ? (<span className="text-3xl cursor-pointer">X</span>) :(
          <svg
          
          className="w-8 h-8 cursor-pointer"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 256 256"
        >
          <rect width="156" height="156" fill="none" />
          <line
            x1="40"
            y1="64"
            x2="216"
            y2="64"
            stroke="currentColor"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <line
            x1="40"
            y1="128"
            x2="216"
            y2="128"
            stroke="currentColor"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <line
            x1="40"
            y1="192"
            x2="216"
            y2="192"
            stroke="currentColor"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </svg>
            )
        }
        </div>
      <div className={`transition-opacity duration-300 ${isClicked?"opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"} w-full p-12 bg-white/10 backdrop-blur-xl 
          p-2 sm:p-10 lg:p-14 
          shadow
          border border-white/20
          sm:mx-auto  absolute top-16 left-0 z-40`}>
        <ul className="flex flex-col justify-center gap-4">
          <li ><a className="mask-link" data-text="About" href="#About"><span className="mask-link__text font-jakarta">About</span></a> </li>
          <li ><a className="mask-link" data-text="Products" href="#Products"><span className="mask-link__text font-jakarta">Products</span></a> </li>
          <li ><a className="mask-link" data-text="services" href="#Services"><span className="mask-link__text font-jakarta">services</span></a> </li>
           <li><a href="#contact" className="px-4 py-2 bg-orange-400 hover:bg-orange-500 transition shadow-lg gap-1 cursor-pointer text-white rounded-full flex justify-center items-center">contact us<svg 
            fill="currentColor"
      className="w-6 h-6"
      viewBox="0 0 32 32" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <g data-name="Layer 2" id="Layer_2">
        <path d="M22,9a1,1,0,0,0,0,1.42l4.6,4.6H3.06a1,1,0,1,0,0,2H26.58L22,21.59A1,1,0,0,0,22,23a1,1,0,0,0,1.41,0l6.36-6.36a.88.88,0,0,0,0-1.27L23.42,9A1,1,0,0,0,22,9Z"/>
      </g>
    </svg></a></li>
        </ul>
        
      </div>
    </nav>
  )
}

export default Navbar;