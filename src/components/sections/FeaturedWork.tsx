"use client";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const projects = [
    { title: "Cyberpunk Ad", category: "Commercial", image: "https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785447137/featured_work_4_e8p8hr.jpg" },
    { title: "Neon Nights", category: "Music Video", image: "https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785443781/THUMBNAIL_1_yjr7nk.jpg" },
    { title: "Urban Flow", category: "Documentary", image: "https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785443781/THUMBNAIL2_jtpufu.png" },
    { title: "Speed Run", category: "Gaming", image: "https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785447137/featured_work_3_stlypx.jpg" }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollContainer = scrollContainerRef.current;
      const scrollWrapper = scrollWrapperRef.current;
      
      if (!scrollContainer || !scrollWrapper) return;

      let mm = gsap.matchMedia();

      // DESKTOP: GSAP Pin & Scrub
      mm.add("(min-width: 768px)", () => {
        const totalWidth = scrollContainer.scrollWidth;
        const viewportWidth = window.innerWidth;

        const horizontalTween = gsap.to(scrollContainer, {
          x: -(totalWidth - viewportWidth),
          ease: "none",
          scrollTrigger: {
            trigger: scrollWrapper,
            start: "top top",
            end: () => `+=${totalWidth}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true, 
          }
        });
        
        const cards = gsap.utils.toArray('.featured-card');
        cards.forEach((card: any) => {
          ScrollTrigger.create({
            trigger: card,
            containerAnimation: horizontalTween,
            start: "left center+=300",
            end: "right center-=300",
            toggleClass: "is-active"
          });
        });
      });

      // MOBILE: Native Scroll Snapping (No Pinning)
      mm.add("(max-width: 767px)", () => {
         const cards = gsap.utils.toArray('.featured-card');
         cards.forEach((card: any) => {
          ScrollTrigger.create({
            trigger: card,
            horizontal: true,
            scroller: scrollContainer,
            start: "left center+=150",
            end: "right center-=150",
            toggleClass: "is-active"
          });
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-black z-20">
      
      {/* The Wrapper that gets pinned on desktop */}
      <div ref={scrollWrapperRef} className="h-[80vh] md:h-screen w-full overflow-hidden flex flex-col justify-center relative">
        
        {/* Sticky Header */}
        <div className="absolute top-8 md:top-16 left-8 md:left-16 z-30 pointer-events-none">
          <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter uppercase drop-shadow-[0_0_20px_rgba(0,0,0,1)] font-oswald">
            Featured <span className="text-white/50">Work</span>
          </h2>
        </div>

        {/* Horizontal Scroll Container */}
        <div ref={scrollContainerRef} className="flex w-full md:w-max items-center h-auto md:h-full px-8 md:px-[10vw] overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none relative" style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}>
          
          <style>{`
            .scrollbar-hide::-webkit-scrollbar {
                display: none;
            }
          `}</style>

          {projects.map((project, idx) => (
            <div key={idx} className="featured-card group relative w-[85vw] md:w-[60vw] h-auto aspect-video md:h-[70vh] md:aspect-auto flex-shrink-0 mx-2 md:mx-8 cursor-none overflow-hidden rounded-[1.5rem] md:rounded-[2rem] snap-center flex items-center justify-center bg-white/5">
              
              {/* Parallax Image inside Card with CSS transitions */}
              <div className="w-full h-full overflow-hidden rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="featured-img w-full h-full object-cover filter grayscale opacity-30 scale-100 transition-all duration-[1500ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-[.is-active]:grayscale-0 group-[.is-active]:opacity-100 group-[.is-active]:scale-110"
                />
              </div>
              
              {/* Overlay Gradient (Subtle) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
            </div>
          ))}
        </div>
        
        {/* Mobile Navigation Buttons */}
        <div className="md:hidden w-full flex justify-center gap-8 mt-6 z-40">
           <button 
             onClick={() => scrollContainerRef.current?.scrollBy({ left: -window.innerWidth * 0.85, behavior: 'smooth' })}
             className="w-12 h-12 rounded-full border border-white/20 bg-black/70 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-all font-bold text-lg"
           >
             ←
           </button>
           <button 
             onClick={() => scrollContainerRef.current?.scrollBy({ left: window.innerWidth * 0.85, behavior: 'smooth' })}
             className="w-12 h-12 rounded-full border border-white/20 bg-black/70 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-all font-bold text-lg"
           >
             →
           </button>
        </div>

      </div>
      
    </section>
  );
}
