"use client";
import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";

export default function Software() {
  const containerRef = useRef<HTMLDivElement>(null);
  const flashlightRef = useRef<HTMLDivElement>(null);
  const [activeTool, setActiveTool] = useState<number | null>(null);

  const software = [
    { name: "Premiere Pro", desc: "Timeline Mastery", image: "https://res.cloudinary.com/dopitrpue/image/upload/v1785444367/premier_pro_y06tgh.webp", color: "#00005c", glow: "#9999ff" }, 
    { name: "DaVinci Resolve", desc: "Color Science", image: "https://res.cloudinary.com/dopitrpue/image/upload/v1785444362/DaVinci_Resolve_Studio_os9uhx.png", color: "#1c1c1e", glow: "#ff5555" },
    { name: "After Effects", desc: "Motion Design", image: "https://res.cloudinary.com/dopitrpue/image/upload/v1785444364/after_effects_yetkkf.webp", color: "#00005c", glow: "#9999ff" },
    { name: "Photoshop", desc: "Raster Editing", image: "https://res.cloudinary.com/dopitrpue/image/upload/v1785444360/Adobe_Photoshop_CC_icon.svg_toeekh.webp", color: "#001d34", glow: "#31a8ff" }
  ];

  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);
  
  // Array to hold refs for each logo to calculate dynamic shadows
  const logoRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    if (!flashlightRef.current || !containerRef.current) return;

    // Smooth trailing flashlight (Cinematic feel)
    quickX.current = gsap.quickTo(flashlightRef.current, "left", { duration: 0.5, ease: "power3.out" });
    quickY.current = gsap.quickTo(flashlightRef.current, "top", { duration: 0.5, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (quickX.current && quickY.current) {
         quickX.current(x);
         quickY.current(y);
      }

      // Dynamic 3D Light Casting (Shadows point away from the light)
      logoRefs.current.forEach((logo) => {
          if (!logo) return;
          const logoRect = logo.getBoundingClientRect();
          const logoCenterX = logoRect.left + logoRect.width / 2 - rect.left;
          const logoCenterY = logoRect.top + logoRect.height / 2 - rect.top;
          
          const deltaX = logoCenterX - x;
          const deltaY = logoCenterY - y;
          
          // Max shadow distance
          const distance = Math.min(Math.sqrt(deltaX * deltaX + deltaY * deltaY), 300);
          const shadowX = (deltaX / distance) * 20 || 0;
          const shadowY = (deltaY / distance) * 20 || 0;

          // Apply dynamic shadow based on light source position
          if (activeTool === null) {
              logo.style.filter = `drop-shadow(${shadowX}px ${shadowY}px 15px rgba(0,0,0,0.9))`;
          }
      });
    };

    const container = containerRef.current;
    container?.addEventListener("mousemove", handleMouseMove);

    return () => {
      container?.removeEventListener("mousemove", handleMouseMove);
    };
  }, [activeTool]);

  return (
    <section 
        ref={containerRef} 
        className="relative w-full py-40 bg-black flex flex-col items-center justify-center z-20 cursor-crosshair min-h-screen overflow-hidden"
    >
      
      {/* Volumetric Ignition Background (When a tool is clicked) */}
      <div 
        className="absolute inset-0 transition-opacity duration-1000 pointer-events-none mix-blend-screen"
        style={{
            opacity: activeTool !== null ? 1 : 0,
            background: activeTool !== null ? `radial-gradient(circle at center, ${software[activeTool].glow} 0%, transparent 60%)` : 'transparent',
            filter: 'blur(100px)'
        }}
      ></div>

      {/* Cinematic Smooth Trailing Flashlight */}
      <div 
        ref={flashlightRef}
        className="absolute w-[600px] h-[600px] pointer-events-none rounded-full transform -translate-x-1/2 -translate-y-1/2 mix-blend-overlay z-10 transition-opacity duration-700"
        style={{
            background: 'radial-gradient(circle at center, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)',
            opacity: activeTool !== null ? 0 : 1 // Hide flashlight when tool ignites
        }}
      ></div>

      <div className="text-center mb-32 px-4 relative z-30">
        <h2 className="text-5xl md:text-7xl font-black text-white/20 uppercase font-oswald tracking-widest mix-blend-difference">
          MY TOOLS
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-16 md:gap-32 max-w-7xl px-8 relative z-30">
        {software.map((sw, idx) => {
            const isActive = activeTool === idx;
            const isIgnited = activeTool !== null;

            return (
            <div 
                key={idx} 
                className={`relative group w-32 h-32 md:w-40 md:h-40 cursor-pointer transition-all duration-700 ease-out perspective-[1000px] ${isActive ? 'scale-105 md:scale-125 z-50' : (isIgnited ? 'scale-75 opacity-10 blur-sm' : 'hover:scale-110 hover:-translate-y-4')}`}
                onClick={() => setActiveTool(isActive ? null : idx)}
            >
                
                {/* 3D Physical Lift Wrapper */}
                <div 
                    className="w-full h-full relative transform-style-3d transition-transform duration-500 group-hover:rotate-x-12 group-hover:-rotate-y-12"
                >
                    {/* The Ignition Glow (Behind the logo) */}
                    <div 
                        className={`absolute inset-0 rounded-full transition-opacity duration-700 pointer-events-none mix-blend-screen blur-xl md:blur-2xl ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-30'}`}
                        style={{ backgroundColor: sw.glow, transform: 'translateZ(-20px)' }}
                    ></div>
                    
                    {/* The Logo */}
                    <img 
                        ref={el => { logoRefs.current[idx] = el }}
                        src={sw.image} 
                        alt={sw.name} 
                        className="w-full h-full object-contain relative z-10 transition-all duration-500" 
                        style={{
                            filter: isActive ? `drop-shadow(0 0 15px ${sw.glow}) drop-shadow(0 0 30px ${sw.glow})` : 'drop-shadow(0 10px 10px rgba(0,0,0,0.8))'
                        }}
                    />
                </div>
                
                {/* Tool Information (Revealed on hover or click) */}
                <div className={`absolute -bottom-20 left-1/2 -translate-x-1/2 text-center transition-all duration-500 w-[250%] ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 pointer-events-none'}`}>
                    <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-widest font-oswald" style={{ color: sw.glow, textShadow: `0 0 20px ${sw.glow}` }}>{sw.name}</h3>
                    <p className="text-xs md:text-sm text-white/80 tracking-widest uppercase mt-2 font-montserrat font-bold">{sw.desc}</p>
                </div>

            </div>
            );
        })}
      </div>
      
    </section>
  );
}
