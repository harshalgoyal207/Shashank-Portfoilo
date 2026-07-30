"use client";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function WorkedWith() {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const imagePreviewRef = useRef<HTMLImageElement>(null);
  
  const clientsList = [
    { name: "NETFLIX", type: "text", img: "/api/media/cinematic_editor_portrait_1785406107066.jpg" },
    { name: "HBO", type: "text", img: "/api/media/cinematic_editor_portrait_1785406107066.jpg" },
    { name: "PARAMOUNT", type: "text", img: "/api/media/cinematic_editor_portrait_1785406107066.jpg" },
    { name: "SONY", type: "text", img: "/api/media/cinematic_editor_portrait_1785406107066.jpg" },
    { name: "A24", type: "text", img: "/api/media/cinematic_editor_portrait_1785406107066.jpg" },
    { name: "AMAZON", type: "text", img: "/api/media/cinematic_editor_portrait_1785406107066.jpg" },
    { name: "MARVEL", type: "text", img: "/api/media/cinematic_editor_portrait_1785406107066.jpg" },
    { name: "WARNER BROS", type: "text", img: "/api/media/cinematic_editor_portrait_1785406107066.jpg" },
    { name: "UNIVERSAL", type: "text", img: "/api/media/cinematic_editor_portrait_1785406107066.jpg" },
    { name: "DISNEY", type: "text", img: "/api/media/cinematic_editor_portrait_1785406107066.jpg" }
  ];

  useEffect(() => {
    // High performance cursor tracking for the floating image preview
    const handleMouseMove = (e: MouseEvent) => {
      if (imagePreviewRef.current) {
        gsap.to(imagePreviewRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.3,
          ease: "power2.out",
          force3D: true
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section 
      className="relative w-full py-32 bg-[#020202] overflow-hidden"
    >
      {/* CSS Keyframes for flawless, zero-gap infinite marquee */}
      <style>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-fast {
          animation: marqueeLeft 20s linear infinite;
        }
      `}</style>

      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#020202] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#020202] to-transparent z-10 pointer-events-none"></div>

      <div className="relative z-20 text-center mb-16 px-4">
        <h2 className="text-3xl md:text-5xl font-black text-white/50 tracking-tighter uppercase font-oswald">
          Trusted By
        </h2>
      </div>

      <div className="flex flex-col gap-8 py-10 relative z-20 w-full overflow-hidden">
        
        {/* ONLY 1 ROW: Moves Fast */}
        <div className="flex w-max animate-marquee-fast hover:[animation-play-state:paused]">
          <div className="flex shrink-0 gap-16 md:gap-32 pr-16 md:pr-32">
            {clientsList.map((client, idx) => (
              <div 
                key={`r1a-${idx}`} 
                className="flex items-center justify-center cursor-none group"
                onMouseEnter={() => setHoveredImage(client.img)}
                onMouseLeave={() => setHoveredImage(null)}
              >
                <h3 className="text-5xl md:text-8xl font-black text-white opacity-20 transition-opacity duration-300 group-hover:opacity-100 font-oswald uppercase tracking-tighter whitespace-nowrap">
                  {client.name}
                </h3>
              </div>
            ))}
          </div>
          {/* Duplicate set for seamless loop */}
          <div className="flex shrink-0 gap-16 md:gap-32 pr-16 md:pr-32">
            {clientsList.map((client, idx) => (
              <div 
                key={`r1b-${idx}`} 
                className="flex items-center justify-center cursor-none group"
                onMouseEnter={() => setHoveredImage(client.img)}
                onMouseLeave={() => setHoveredImage(null)}
              >
                <h3 className="text-5xl md:text-8xl font-black text-white opacity-20 transition-opacity duration-300 group-hover:opacity-100 font-oswald uppercase tracking-tighter whitespace-nowrap">
                  {client.name}
                </h3>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Floating Image Preview that tracks cursor */}
      <img 
        ref={imagePreviewRef}
        src={hoveredImage || ""}
        alt="Client Preview"
        className={`fixed top-0 left-0 w-80 h-96 object-cover pointer-events-none z-50 rounded-2xl transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${hoveredImage ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
        style={{ willChange: 'transform, opacity' }}
      />
      
    </section>
  );
}
