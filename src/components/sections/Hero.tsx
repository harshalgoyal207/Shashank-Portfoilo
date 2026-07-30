"use client";
import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import Hero3DModel from "../canvas/Hero3DModel";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textLeftRef = useRef<HTMLDivElement>(null);
  const textRightRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2.5 }); // Wait for preloader

      // Image reveal (Slide up mask)
      tl.fromTo(imageRef.current, 
        { height: "0%" },
        { height: "100%", duration: 1.5, ease: "power4.inOut" }
      )
      // Text reveal
      .fromTo([textLeftRef.current, textRightRef.current],
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.2 },
        "-=0.8"
      );

      // Subtle parallax on mouse move
      const handleMouseMove = (e: MouseEvent) => {
        setMousePos({ x: e.clientX, y: e.clientY });
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        gsap.to(imageRef.current, { 
          x: x * 2, 
          y: y * 2, 
          duration: 1, 
          ease: "power2.out" 
        });
        
        gsap.to([textLeftRef.current, textRightRef.current], {
          x: x * -1,
          y: y * -1,
          duration: 1.5,
          ease: "power2.out"
        });
      };
      
      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-screen flex flex-col md:flex-row items-center justify-center px-4 md:px-12 overflow-hidden bg-[#050505]"
    >
      
      {/* Background Grid Pattern - Continuously scrolling */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', 
          backgroundSize: '60px 60px',
          animation: 'scrollGrid 15s linear infinite'
        }}
      ></div>

      <style>{`
        @keyframes scrollGrid {
          0% { transform: translateY(0); }
          100% { transform: translateY(60px); }
        }
      `}</style>

      {/* 3D Model Background */}
      <div ref={imageRef} className="absolute inset-0 z-0 overflow-hidden">
        <Hero3DModel />
      </div>

      <div className="relative z-10 w-full max-w-screen-2xl h-[90vh] md:h-[85vh] flex flex-col md:flex-row items-center justify-between pointer-events-none pb-8 md:pb-0">
        
        {/* Left Column: Typography */}
        <div ref={textLeftRef} className="w-full md:w-1/3 flex flex-col items-center md:items-start justify-start md:justify-center text-center md:text-left order-1 h-auto md:h-full mt-10 md:mt-0 opacity-0 pointer-events-auto z-50">
          
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-[17vw] md:text-[8vw] font-black leading-[0.85] tracking-tighter text-white font-oswald drop-shadow-2xl">
              SHASHANK
            </h1>
            {/* Mobile Only: Last Name right under First Name */}
            <h1 className="md:hidden text-[17vw] font-black leading-[0.85] tracking-tighter text-white/20 font-oswald -mt-1 drop-shadow-2xl">
              DANDOTIYA
            </h1>
          </div>
          
          {/* Desktop Only: Desc and Tools */}
          <p className="hidden md:block mt-6 text-white/50 text-sm md:text-base font-light tracking-widest uppercase font-montserrat max-w-xs md:max-w-none">
            Crafting stories that move millions. High-end video editing and motion design.
          </p>
          <div className="hidden md:flex mt-12 flex-col items-center md:flex-row gap-4 md:gap-6">
            <span className="text-[10px] md:text-[12px] text-white/30 uppercase tracking-[0.3em] font-montserrat font-bold">Expert In</span>
            <div className="flex items-center gap-4 md:gap-6">
              <img src="https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444367/premier_pro_y06tgh.webp" alt="Premiere Pro" className="w-10 h-10 md:w-16 md:h-16 md:opacity-30 md:hover:opacity-100 md:hover:scale-125 transition-all duration-300 md:filter md:grayscale md:hover:grayscale-0 drop-shadow-md md:drop-shadow-lg cursor-none" />
              <img src="https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444364/after_effects_yetkkf.webp" alt="After Effects" className="w-10 h-10 md:w-16 md:h-16 md:opacity-30 md:hover:opacity-100 md:hover:scale-125 transition-all duration-300 md:filter md:grayscale md:hover:grayscale-0 drop-shadow-md md:drop-shadow-lg cursor-none" />
              <img src="https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444362/DaVinci_Resolve_Studio_os9uhx.png" alt="DaVinci Resolve" className="w-10 h-10 md:w-16 md:h-16 md:opacity-30 md:hover:opacity-100 md:hover:scale-125 transition-all duration-300 md:filter md:grayscale md:hover:grayscale-0 drop-shadow-md md:drop-shadow-lg cursor-none" />
              <img src="https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444360/Adobe_Photoshop_CC_icon.svg_toeekh.webp" alt="Photoshop" className="w-10 h-10 md:w-16 md:h-16 md:opacity-30 md:hover:opacity-100 md:hover:scale-125 transition-all duration-300 md:filter md:grayscale md:hover:grayscale-0 drop-shadow-md md:drop-shadow-lg cursor-none" />
            </div>
          </div>

          {/* Mobile Only: Desc, Tools, and Services */}
          <div className="flex md:hidden flex-col items-center justify-center gap-3 mt-6">
             <div className="flex items-center gap-5">
              <img src="https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444367/premier_pro_y06tgh.webp" alt="Premiere Pro" className="w-10 h-10 opacity-70 drop-shadow-xl" />
              <img src="https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444364/after_effects_yetkkf.webp" alt="After Effects" className="w-10 h-10 opacity-70 drop-shadow-xl" />
              <img src="https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444362/DaVinci_Resolve_Studio_os9uhx.png" alt="DaVinci Resolve" className="w-10 h-10 opacity-70 drop-shadow-xl" />
              <img src="https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444360/Adobe_Photoshop_CC_icon.svg_toeekh.webp" alt="Photoshop" className="w-10 h-10 opacity-70 drop-shadow-xl" />
             </div>
             
             <p className="text-white/40 text-[10px] mt-1 font-light tracking-[0.2em] uppercase font-montserrat px-4 text-center">
                Crafting stories that move millions.
             </p>

             {/* Mobile Services Grid: 4 Services, 2 per line */}
             <div className="grid grid-cols-2 gap-x-8 gap-y-4 mt-6 text-white/50 uppercase tracking-[0.15em] text-[10px] font-bold text-center font-montserrat w-full px-6">
                <span className="border border-white/10 rounded-full py-2 bg-white/5">Video Editing</span>
                <span className="border border-white/10 rounded-full py-2 bg-white/5">Motion Graphics</span>
                <span className="border border-white/10 rounded-full py-2 bg-white/5">Color Grading</span>
                <span className="border border-white/10 rounded-full py-2 bg-white/5">Storytelling</span>
             </div>
          </div>

        </div>

        {/* Right Column: Typography & Details */}
        <div ref={textRightRef} className="w-full md:w-1/3 flex flex-col items-center md:items-end justify-end md:justify-center text-center md:text-right order-3 h-auto md:h-full opacity-0 pointer-events-auto gap-3 md:gap-0 z-50">
          <h1 className="hidden md:block text-[15vw] md:text-[8vw] font-black leading-[0.8] tracking-tighter text-white/20 font-oswald md:mb-12">
            DANDOTIYA
          </h1>
          
          {/* Desktop Categories */}
          <div className="hidden md:flex flex-col gap-4 text-white/50 uppercase tracking-[0.2em] text-xs font-bold text-right font-montserrat">
            <span className="hover:text-white transition-colors cursor-none">Video Editing</span>
            <span className="hover:text-white transition-colors cursor-none">Motion Graphics</span>
            <span className="hover:text-white transition-colors cursor-none">Color Grading</span>
            <span className="hover:text-white transition-colors cursor-none">Storytelling</span>
          </div>

        </div>

      </div>

    </section>
  );
}
