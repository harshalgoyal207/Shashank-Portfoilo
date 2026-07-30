"use client";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.about-word');
      
      // Terminal-style Typing Animation
      gsap.fromTo(words, 
        { opacity: 0 },
        { 
          opacity: 1, 
          duration: 0.01, // Instant appearance (no fade)
          ease: "none",
          stagger: 0.08,  // Typing speed (0.08 seconds per word)
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%", // Start typing when section comes into view
          }
        }
      );
      
      // Interactive Flashlight Cursor Tracking
      quickX.current = gsap.quickTo('.about-orb', "left", { duration: 0.8, ease: "power3.out" });
      quickY.current = gsap.quickTo('.about-orb', "top", { duration: 0.8, ease: "power3.out" });

      const handleMouseMove = (e: MouseEvent) => {
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        if (quickX.current && quickY.current) {
          quickX.current(e.clientX - rect.left);
          quickY.current(e.clientY - rect.top);
        }
      };

      sectionRef.current?.addEventListener("mousemove", handleMouseMove);

      return () => {
         sectionRef.current?.removeEventListener("mousemove", handleMouseMove);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const wrapWords = (text: string, className: string = "") => {
    return text.split(" ").map((word, idx) => (
      <span 
        key={idx} 
        // Added Magnetic Hover Interaction to each word
        className={`inline-block about-word ${className} mr-[0.2em] transform-gpu origin-bottom hover:text-white hover:-translate-y-2 hover:scale-110 hover:drop-shadow-[0_0_20px_rgba(255,255,255,1)] transition-all duration-300 cursor-crosshair`} 
      >
        {word}
      </span>
    ));
  };

  return (
    <section ref={sectionRef} className="relative w-full min-h-screen bg-black py-32 flex items-center justify-center overflow-hidden z-20 border-y border-white/10 group">
      
      {/* Interactive Cursor Spotlight */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div 
            className="about-orb absolute w-[800px] h-[800px] rounded-full mix-blend-screen filter blur-[150px] transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-30 transition-opacity duration-1000" 
            style={{ 
                background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(0,0,0,1) 70%)', 
                left: '50%', 
                top: '50%' 
            }}
        ></div>
      </div>

      <div ref={textRef} className="z-10 w-full max-w-6xl px-8 flex flex-col gap-24 text-center md:text-left perspective-1000">
        
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] text-white tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.2)] font-oswald uppercase">
          {wrapWords("CRAFTING STORIES THAT MOVE")}
          <span className="inline-block about-word italic font-serif font-light tracking-normal ml-4 text-white/50 lowercase hover:text-white hover:-translate-y-2 hover:scale-110 hover:drop-shadow-[0_0_20px_rgba(255,255,255,1)] transition-all duration-300 cursor-crosshair">millions.</span>
        </h2>
        
        <div className="flex flex-col gap-12 md:w-3/4 ml-auto">
          <p className="text-2xl md:text-4xl text-white/50 leading-tight font-light tracking-tight">
            {wrapWords("With ")}
            <span className="text-white font-medium inline-block about-word mr-[0.2em] hover:-translate-y-2 hover:scale-110 hover:drop-shadow-[0_0_20px_rgba(255,255,255,1)] transition-all duration-300 cursor-crosshair">2.5+ years of experience</span>
            {wrapWords("in high-end video editing and motion design, I don't just cut clips together. I build immersive visual experiences.")}
          </p>

          <p className="text-2xl md:text-4xl text-white/50 leading-tight font-light tracking-tight">
            {wrapWords("From fast-paced cinematic edits to sleek motion graphics, I provide ")}
            <span className="text-white font-medium inline-block about-word mr-[0.2em] hover:-translate-y-2 hover:scale-110 hover:drop-shadow-[0_0_20px_rgba(255,255,255,1)] transition-all duration-300 cursor-crosshair">lightning-fast delivery</span>
            {wrapWords("without compromising on world-class quality.")}
          </p>
        </div>

      </div>
    </section>
  );
}
