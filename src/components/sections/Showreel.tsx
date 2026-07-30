"use client";
import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from '@studio-freight/react-lenis';

gsap.registerPlugin(ScrollTrigger);

export default function Showreel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [isMuted, setIsMuted] = useState(true); 
  const lenis = useLenis();
  const lenisRef = useRef(lenis);

  // Keep a fresh reference to lenis for closures (like GSAP's onEnter)
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  useEffect(() => {
    if (isLocked) {
      if (lenis) lenis.stop();
      document.body.style.overflow = "hidden";
    } else {
      if (lenis) lenis.start();
      document.body.style.overflow = "";
    }
    
    return () => {
      if (lenis) lenis.start();
      document.body.style.overflow = "";
    };
  }, [isLocked, lenis]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 60%", 
        onEnter: () => {
          if (!hasPlayed && !isPlaying && videoRef.current) {
            
            // Because it's muted, this will NEVER throw the console error! It will just flawlessly play.
            const playPromise = videoRef.current.play();
            if (playPromise !== undefined) {
               playPromise.then(() => {
                  setIsPlaying(true);
                  
                  // Use Lenis's built-in scrollTo to prevent fighting with native scroll
                  if (lenisRef.current && containerRef.current) {
                      lenisRef.current.scrollTo(containerRef.current, { 
                          duration: 1.2, 
                          lock: true, // Tell Lenis to ignore user inputs during this animation
                          onComplete: () => {
                              // Only lock the screen AFTER the centering is 100% finished
                              setIsLocked(true);
                          }
                      });
                  } else if (containerRef.current) {
                      // Fallback for extreme edge cases where Lenis isn't loaded
                      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      setTimeout(() => setIsLocked(true), 1200);
                  }
               }).catch((err) => {
                  console.warn("Autoplay fallback:", err);
               });
            }
          }
        }
      });
    }, containerRef);

    const timeout = setTimeout(() => {
       ScrollTrigger.refresh();
    }, 500);

    return () => {
      clearTimeout(timeout);
      ctx.revert();
    };
  }, [hasPlayed]);

  const handleVideoEnded = () => {
    setIsPlaying(false);
    setIsLocked(false);
    setHasPlayed(true);
  };
  
  const handleSkip = () => {
    setIsPlaying(false);
    setIsLocked(false);
    setHasPlayed(true);
    if (videoRef.current) videoRef.current.pause();
  };
  
  const handleReplay = () => {
     setHasPlayed(false);
     setIsPlaying(true);
     setIsMuted(false); // Play with sound on replay
     
     if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play();
     }
     
     if (lenisRef.current && containerRef.current) {
         lenisRef.current.scrollTo(containerRef.current, { 
             duration: 1.2, 
             lock: true,
             onComplete: () => setIsLocked(true)
         });
     } else if (containerRef.current) {
         containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
         setTimeout(() => setIsLocked(true), 1200);
     }
  };

  return (
    <section id="showreel" ref={containerRef} className="relative w-full h-screen bg-black flex flex-col items-center justify-center overflow-hidden z-50">
      
      {/* The Showreel Video */}
      <video 
        ref={videoRef}
        src="https://res.cloudinary.com/dopitrpue/video/upload/q_auto,f_auto/v1785443776/Main_center_video_kmafvq.mov" 
        preload="auto"
        playsInline 
        muted={isMuted}
        onEnded={handleVideoEnded}
        className="absolute inset-0 w-full h-full object-contain md:object-cover bg-black z-0 transition-opacity duration-1000 opacity-100" 
      />
      
      {/* Skip Button */}
      {isPlaying && (
        <button 
          onClick={handleSkip} 
          className="absolute bottom-8 right-6 md:bottom-12 md:right-12 z-50 text-white border border-white/30 bg-black/80 px-6 py-2 md:px-8 md:py-3 rounded-full font-oswald text-sm md:text-base uppercase tracking-widest backdrop-blur-md transition-all duration-300 shadow-2xl drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
        >
          Skip Showreel
        </button>
      )}

      {/* Unmute Overlay */}
      {isPlaying && isMuted && (
        <button 
          onClick={() => setIsMuted(false)} 
          className="absolute inset-0 m-auto w-32 h-32 md:w-40 md:h-40 rounded-full border border-white/20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md hover:scale-110 hover:bg-white/10 transition-all duration-500 shadow-[0_0_50px_rgba(255,255,255,0.15)] z-50 group cursor-none"
        >
          <svg className="w-10 h-10 md:w-12 md:h-12 text-white mb-2" fill="currentColor" viewBox="0 0 24 24">
             <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
          </svg>
          <span className="text-white font-oswald tracking-widest uppercase text-xs md:text-sm animate-pulse">
             Tap to Unmute
          </span>
        </button>
      )}

      {/* Replay Icon (shows when finished) */}
      {!isPlaying && hasPlayed && (
        <div 
          onClick={handleReplay}
          className="absolute inset-0 flex flex-col items-center justify-center cursor-none z-10 hover-trigger group bg-black/40 backdrop-blur-sm"
        >
          <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center bg-black/60 backdrop-blur-md group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
             <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[18px] border-l-white border-b-[12px] border-b-transparent ml-2"></div>
          </div>
          <span className="mt-6 text-white font-oswald tracking-widest uppercase text-sm md:text-lg drop-shadow-md">
             Replay Showreel
          </span>
        </div>
      )}

    </section>
  );
}
