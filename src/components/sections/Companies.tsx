"use client";
import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Companies() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const mouseCardRef = useRef<HTMLDivElement>(null);
  
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null);
  const isHoveredRef = useRef(false);
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);
  
  const [activeClient, setActiveClient] = useState<any>(null);
  const [isCardVisible, setIsCardVisible] = useState(false);

  const clients = [
    { 
        name: "MOTOFOXYY", 
        platform: "YouTube", 
        stats: "78.3K", 
        statLabel: "Subscribers",
        type: "youtube",
        handle: "@motofoxyy",
        bio: "Automotive & Lifestyle content creator.",
        img: "/api/media/media__1785417510293.png" 
    },
    { 
        name: "SENSES INDIA", 
        platform: "Instagram", 
        stats: "79.4K", 
        statLabel: "Followers",
        type: "instagram",
        handle: "@senses_india",
        bio: "Premium Indian Aesthetics & Culture.",
        img: "/api/media/media__1785417571941.png"
    },
    { 
        name: "HAMDARD", 
        platform: "Instagram", 
        stats: "50.1K", 
        statLabel: "Followers",
        type: "instagram",
        handle: "@hamdard",
        bio: "Health, Wellness & Legacy.",
        img: "/api/media/media__1785417629103.png"
    },
    { 
        name: "BONJOUR", 
        platform: "Instagram", 
        stats: "53K", 
        statLabel: "Followers",
        type: "instagram",
        handle: "@bonjour",
        bio: "Fashion, Style, and Elegance.",
        img: "/api/media/media__1785417678940.png"
    },
    { 
        name: "TRIUMPH BIKES", 
        platform: "Instagram", 
        stats: "42.3K", 
        statLabel: "Followers",
        type: "instagram",
        handle: "@triumphbikes",
        bio: "For the Ride. Official Triumph Motorcycles.",
        img: "/api/media/media__1785417727754.png"
    }
  ];

  const loopedClients = [...clients, ...clients, ...clients, ...clients, ...clients, ...clients];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const t1 = gsap.to(row1Ref.current, {
        xPercent: -50,
        duration: 50, 
        ease: "none",
        repeat: -1,
        force3D: true 
      });
      
      marqueeTweenRef.current = t1;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          if (!isHoveredRef.current) {
            const velocity = Math.abs(self.getVelocity());
            const scale = 1 + velocity / 100;
            gsap.to(t1, { timeScale: scale, duration: 0.5, overwrite: true });
            gsap.to(t1, { timeScale: 1, duration: 1, delay: 0.5, overwrite: true });
          }
        }
      });

      quickX.current = gsap.quickTo(mouseCardRef.current, "x", { duration: 0.15, ease: "power3.out" });
      quickY.current = gsap.quickTo(mouseCardRef.current, "y", { duration: 0.15, ease: "power3.out" });

      const handleMouseMove = (e: MouseEvent) => {
        if (quickX.current && quickY.current && mouseCardRef.current) {
          const width = mouseCardRef.current.offsetWidth;
          const height = mouseCardRef.current.offsetHeight;
          
          // Smart Offset: 
          // If cursor is on the right half of the screen, show the card to the LEFT of the cursor.
          // If cursor is on the left half, show the card to the RIGHT of the cursor.
          // This ensures the card NEVER hides the text you are hovering and never goes off-screen!
          const xOffset = e.clientX > window.innerWidth / 2 ? -width - 20 : 20;
          
          // Clamp Y position to ensure the card NEVER goes off the top or bottom of the screen
          let targetY = e.clientY - height / 2;
          const padding = 20;
          if (targetY < padding) {
              targetY = padding; // Prevent top cutoff
          } else if (targetY + height > window.innerHeight - padding) {
              targetY = window.innerHeight - height - padding; // Prevent bottom cutoff
          }
          
          quickX.current(e.clientX + xOffset);
          quickY.current(targetY);
        }
      };

      window.addEventListener("mousemove", handleMouseMove);
      
      return () => {
         window.removeEventListener("mousemove", handleMouseMove);
      };

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (e: React.MouseEvent, client: any) => {
    if (window.innerWidth < 768) return; // Disable hover card on mobile
    
    isHoveredRef.current = true;
    
    // Instantly teleport the card to the cursor before it fades in to prevent it from flashing in the corner
    if (mouseCardRef.current) {
        const width = 320; // Known width of the card
        const height = 400; // Approximate height
        const xOffset = e.clientX > window.innerWidth / 2 ? -width - 20 : 20;
        
        let targetY = e.clientY - height / 2;
        const padding = 20;
        if (targetY < padding) {
            targetY = padding;
        } else if (targetY + height > window.innerHeight - padding) {
            targetY = window.innerHeight - height - padding;
        }
        
        gsap.set(mouseCardRef.current, { x: e.clientX + xOffset, y: targetY });
        
        // Also update quickTo internals so the next mousemove doesn't jump
        if (quickX.current) quickX.current(e.clientX + xOffset);
        if (quickY.current) quickY.current(targetY);
    }

    setActiveClient(client);
    setIsCardVisible(true);
    
    if (marqueeTweenRef.current) {
      gsap.to(marqueeTweenRef.current, { timeScale: 0, duration: 0.5, overwrite: true }); 
    }
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    setIsCardVisible(false); // Only trigger the fade out. Keep activeClient so it doesn't change layout!
    
    if (marqueeTweenRef.current) {
      gsap.to(marqueeTweenRef.current, { timeScale: 1, duration: 0.5, overwrite: true }); 
    }
  };

  return (
    <>
      <section ref={sectionRef} className="relative w-full py-16 md:py-32 bg-black overflow-hidden z-20 flex flex-col justify-center transform-gpu cursor-crosshair group border-y border-white/5">
      
      <div className="mb-16 text-center z-10">
        <h2 className="text-xl text-white/50 tracking-[0.5em] uppercase font-oswald relative z-10">Trusted By</h2>
      </div>

      <div className={`relative w-full flex flex-col gap-10 transition-opacity duration-300 z-10 will-change-opacity ${isCardVisible ? 'opacity-30' : 'opacity-100'}`}>
        
        {/* MARQUEE */}
        <div className="w-max flex overflow-visible">
          <div ref={row1Ref} className="flex gap-10 whitespace-nowrap px-10 w-full" style={{ willChange: 'transform' }}>
            {loopedClients.map((client, idx) => (
              <div 
                key={idx} 
                className="px-10 py-5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all duration-300 flex-shrink-0 cursor-none transform-gpu"
                onMouseEnter={(e) => handleMouseEnter(e, client)}
                onMouseLeave={handleMouseLeave}
              >
                <span className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter font-montserrat">
                    {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      </section>

      {/* FLOATING CODED PROFILE CARD (Moved outside section to escape overflow-hidden cutoff) */}
      <div 
        ref={mouseCardRef}
        className="fixed top-0 left-0 z-[100] pointer-events-none will-change-transform hidden md:flex"
      >
        <div className={`w-[320px] bg-[#0a0a0a] rounded-2xl border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.9)] overflow-hidden flex-col text-white font-montserrat transition-all duration-300 ease-out transform-gpu ${isCardVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
            
            {/* Conditional Rendering based on Platform Type */}
            {activeClient?.type === "instagram" ? (
                // --- INSTAGRAM CODED UI ---
                <div className="p-4 flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                        <span className="font-semibold text-sm">{activeClient.handle}</span>
                        <svg className="w-5 h-5 text-white/80" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                    </div>
                    
                    {/* Profile Stats */}
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                            <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
                                {/* Auto-generated Avatar */}
                                <img src={`https://ui-avatars.com/api/?name=${activeClient.name}&background=random&color=fff&bold=true`} alt="avatar" className="w-full h-full object-cover" />
                            </div>
                        </div>
                        <div className="flex gap-4 text-center">
                            <div className="flex flex-col"><span className="font-bold text-sm">342</span><span className="text-[10px] text-white/50">Posts</span></div>
                            <div className="flex flex-col"><span className="font-bold text-sm">{activeClient.stats}</span><span className="text-[10px] text-white/50">{activeClient.statLabel}</span></div>
                            <div className="flex flex-col"><span className="font-bold text-sm">12</span><span className="text-[10px] text-white/50">Following</span></div>
                        </div>
                    </div>

                    {/* Bio */}
                    <div className="flex flex-col mb-4">
                        <span className="font-bold text-sm">{activeClient.name}</span>
                        <span className="text-xs text-white/70">{activeClient.bio}</span>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-2">
                        <div className="flex-1 bg-white text-black py-1.5 rounded-lg text-sm font-bold text-center">Follow</div>
                        <div className="flex-1 bg-white/10 text-white py-1.5 rounded-lg text-sm font-bold text-center">Message</div>
                    </div>
                </div>
            ) : (
                // --- YOUTUBE CODED UI ---
                <div className="flex flex-col">
                    {/* Banner */}
                    <div className="w-full h-24 bg-gradient-to-r from-red-600 to-red-900 relative">
                        {/* Avatar */}
                        <div className="absolute -bottom-8 left-4 w-16 h-16 rounded-full border-4 border-[#0a0a0a] bg-black overflow-hidden">
                             <img src={`https://ui-avatars.com/api/?name=${activeClient?.name}&background=random&color=fff&bold=true`} alt="avatar" className="w-full h-full object-cover" />
                        </div>
                    </div>
                    
                    <div className="px-4 pt-10 pb-4">
                        <h3 className="font-bold text-lg">{activeClient?.name}</h3>
                        <p className="text-xs text-white/50 mt-1">{activeClient?.handle} • {activeClient?.stats} {activeClient?.statLabel}</p>
                        <p className="text-xs text-white/70 mt-3">{activeClient?.bio}</p>
                        
                        <div className="mt-4 bg-white text-black py-2 rounded-full text-sm font-bold text-center w-full">
                            Subscribe
                        </div>
                    </div>
                </div>
            )}

        </div>
      </div>
    </>
  );
}
