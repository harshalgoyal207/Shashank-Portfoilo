"use client";
import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [isComplete, setIsComplete] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!containerRef.current || !textRef.current) return;

    // CRITICAL FIX: Wrapped in gsap.context()
    // In React 18+, without this, the animation runs twice simultaneously in the background 
    // and they fight each other for control of the pixels, causing massive lag/stuttering.
    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        delay: 0.5,
        onComplete: () => setIsComplete(true)
      });

      // 1. Reveal and cinematic zoom in one smooth motion
      tl.fromTo(textRef.current,
        { opacity: 0, scale: 1.1, letterSpacing: '2px', force3D: true },
        { opacity: 1, scale: 1, letterSpacing: '4px', duration: 1.5, ease: "power4.out", force3D: true }
      )
      
      // 2. Zip Text outwards (Going BIG) before shattering grid
      .to(textRef.current, { opacity: 0, scale: 1.5, duration: 0.4, delay: 0.5, ease: "power3.in", force3D: true })
      
      // Shatter Grid: Bottom to Top with White Flashes
      .to('.preloader-square', {
        keyframes: [
          { backgroundColor: "#ffffff", duration: 0.05, ease: "none" },
          { scale: 0, opacity: 0, duration: 0.4, ease: "power2.inOut" }
        ],
        stagger: (index) => {
          const row = Math.floor(index / 10);
          return (9 - row) * 0.06 + (Math.random() * 0.08); 
        },
        force3D: true
      }, "-=0.2")
      
      // Hide container
      .to(containerRef.current, { opacity: 0, duration: 0.2 })
      .to(containerRef.current, { display: 'none', duration: 0 });

    }, containerRef); // Scoped to this component

    // Clean up to prevent the double-render lag bug
    return () => ctx.revert();

  }, []);

  if (isComplete) return null;

  return (
    <div ref={containerRef} className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden pointer-events-none bg-transparent">
      
      <div className="absolute inset-0 grid grid-cols-10 grid-rows-10 z-0">
         {Array.from({ length: 100 }).map((_, i) => (
            <div 
              key={i} 
              className="preloader-square w-full h-full bg-[#050505] transform-gpu"
            />
         ))}
      </div>
      
      <h1 ref={textRef} className="opacity-0 text-3xl md:text-7xl font-black text-white uppercase relative z-10 text-center font-oswald whitespace-normal md:whitespace-nowrap tracking-[4px] md:tracking-[10px] transform-gpu px-6 leading-tight" style={{ willChange: 'transform, opacity' }}>
        WE EDIT EVERYTHING
      </h1>
      
    </div>
  );
}
