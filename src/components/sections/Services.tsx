"use client";
import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const servicesList = [
    { title: "Video Editing", media: "https://res.cloudinary.com/dopitrpue/video/upload/q_auto,f_auto/v1785446986/Services-BTS-edits_m5nfpe.mp4", tools: ["https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444367/premier_pro_y06tgh.webp"] },
    { title: "Motion Graphics", media: "https://res.cloudinary.com/dopitrpue/video/upload/q_auto,f_auto/v1785443766/Services-motion-graphics_acgmzu.mp4", tools: ["https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444364/after_effects_yetkkf.webp"] },
    { title: "Cinematography", media: "https://res.cloudinary.com/dopitrpue/video/upload/q_auto,f_auto/v1785444143/Services-cinematography_nycozi.mp4", tools: ["https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444367/premier_pro_y06tgh.webp"] },
    { title: "Graphic Designing", media: "https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785443766/Services-Graphic-design_zz83rr.jpg", tools: ["https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444360/Adobe_Photoshop_CC_icon.svg_toeekh.webp"] },
    { title: "Thumbnail Designing", media: "https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785443777/Services-thumbnail_wx49ze.jpg", tools: ["https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444360/Adobe_Photoshop_CC_icon.svg_toeekh.webp"] },
    { title: "Branding Reels", media: "https://res.cloudinary.com/dopitrpue/video/upload/q_auto,f_auto/v1785443790/Services-branding_fqgv4s.mp4", tools: ["https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444367/premier_pro_y06tgh.webp", "https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444364/after_effects_yetkkf.webp"] },
    { title: "Real Estate Videos", media: "https://res.cloudinary.com/dopitrpue/video/upload/q_auto,f_auto/v1785443783/Services-realestate_ejrgzr.mp4", tools: ["https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444367/premier_pro_y06tgh.webp"] },
    { title: "Phonk Edits", media: "https://res.cloudinary.com/dopitrpue/video/upload/q_auto,f_auto/v1785443773/Services-phonk-edits_ncdkep.mp4", tools: ["https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444364/after_effects_yetkkf.webp"] },
    { title: "Commercial Ads", media: "https://res.cloudinary.com/dopitrpue/video/upload/q_auto,f_auto/v1785443794/Services-Commercial-ads_dc1zuw.mp4", tools: ["https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444367/premier_pro_y06tgh.webp", "https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785444362/DaVinci_Resolve_Studio_os9uhx.png"] },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.service-item');
      
      // Only pin right column on desktop. The ScrollTrigger will still fire on mobile for activeIndex
      let mm = gsap.matchMedia();
      
      mm.add("(min-width: 768px)", () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: rightColRef.current,
        });

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            if (cardRef.current) {
                gsap.to(cardRef.current, {
                  rotateX: -self.getVelocity() * 0.005,
                  rotateY: self.getVelocity() * 0.002,
                  duration: 0.5,
                  ease: "power3.out",
                  overwrite: "auto"
                });
            }
          }
        });
      });

      // All Devices: Auto-activate items on scroll
      items.forEach((item: any, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 40%", 
          end: "bottom 40%",
          onEnter: () => setActiveIndex(i),
          onEnterBack: () => setActiveIndex(i),
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-black overflow-visible z-20 border-y border-white/10 flex flex-col md:flex-row">
      
      {/* Background Grid Pattern instead of laggy noise */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>

      {/* Left Column (Scrolling List) */}
      <div className="w-full md:w-5/12 pt-0 md:pt-32 relative z-10">
        
        {/* Sticky Header */}
        <div className="sticky top-0 z-40 w-full px-8 md:pl-16 md:top-32 bg-black/95 backdrop-blur-xl md:bg-transparent pt-6 pb-4 border-b border-white/10 md:border-none">
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase drop-shadow-[0_0_20px_rgba(0,0,0,1)] md:bg-black/80 md:backdrop-blur-md md:py-4 md:rounded-xl font-oswald">
            My Services
          </h2>
        </div>
        
        <div className="flex flex-col gap-24 pb-16 md:pb-[50vh] mt-16 px-8 md:pl-16">
          {servicesList.map((service, index) => (
            <div key={index} className="service-item group relative cursor-none font-oswald flex flex-col items-start gap-4">
              
              {/* Sticky Title Bar on Mobile */}
              <div className="flex items-center gap-6 sticky top-[88px] z-30 bg-black/95 backdrop-blur-md py-4 w-[100vw] -mx-8 px-8 md:w-auto md:mx-0 md:px-0 md:static md:bg-transparent md:py-0 md:z-auto border-b border-white/5 md:border-none">
                  {/* Service Title */}
                  <span className={`text-3xl md:text-6xl font-black tracking-tighter uppercase transition-colors duration-500 whitespace-nowrap ${activeIndex === index ? "text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]" : "text-white/20"}`}>
                    {service.title}
                  </span>
                  
                  {/* Tool Icons */}
                  {service.tools && service.tools.length > 0 && (
                    <div className={`flex items-center gap-2 md:gap-3 transition-all duration-500 ${activeIndex === index ? 'opacity-100 translate-x-0' : 'opacity-20 -translate-x-4 grayscale'}`}>
                      {service.tools.map((iconUrl, i) => (
                        <div key={i} className={`w-8 h-8 md:w-14 md:h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center p-1.5 md:p-2 shadow-xl ${activeIndex === index ? 'shadow-white/10' : ''}`}>
                          <img src={iconUrl} alt="tool" className="w-full h-full object-contain drop-shadow-md" />
                        </div>
                      ))}
                    </div>
                  )}
              </div>

              {/* Mobile Inline Media (hidden on md) */}
              <div className={`w-full mt-4 md:hidden overflow-hidden rounded-[2rem] border transition-all duration-700 ease-out flex items-center justify-center ${activeIndex === index ? 'opacity-100 border-white/20 scale-100' : 'opacity-20 border-transparent scale-95 grayscale'}`}>
                  {service.media.endsWith('.mp4') ? (
                    <video src={service.media} preload="auto" autoPlay loop muted playsInline className="w-full h-auto max-h-[60vh] object-contain" />
                  ) : (
                    <img src={service.media} fetchPriority="high" alt={service.title} className="w-full h-auto max-h-[60vh] object-contain" />
                  )}
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Right Column (Pinned 3D Glass Video Card) */}
      <div className="hidden md:flex md:w-7/12 h-screen relative items-center justify-center p-8 z-10">
        <div ref={rightColRef} className="w-full h-full flex items-center justify-center perspective-1000">
          <div 
            ref={cardRef}
            className={`w-fit h-fit max-w-[90vw] md:max-w-[65vw] max-h-[90vh] rounded-[2rem] border border-white/20 bg-neutral-900 shadow-[0_30px_100px_rgba(255,255,255,0.05)] flex items-center justify-center transition-all duration-700 ease-out overflow-hidden hover-trigger relative`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* The Video Media */}
            <div className="relative z-0 bg-black flex items-center justify-center">
              {servicesList.map((svc, i) => (
                <div key={i} className={`flex items-center justify-center transition-all duration-500 ${activeIndex === i ? 'relative opacity-100' : 'absolute inset-0 opacity-0 pointer-events-none'}`}>
                  {svc.media.endsWith('.mp4') ? (
                    <video src={svc.media} preload="auto" autoPlay loop muted playsInline className="max-w-[90vw] md:max-w-[65vw] max-h-[90vh] w-auto h-auto block" />
                  ) : (
                    <img src={svc.media} fetchPriority="high" alt={svc.title} className="max-w-[90vw] md:max-w-[65vw] max-h-[90vh] w-auto h-auto block" />
                  )}
                </div>
              ))}
            </div>
            
            <div className="absolute inset-4 border border-white/10 rounded-[1.5rem] transform translate-z-10 flex items-end justify-center p-8 text-center z-10 pointer-events-none">
               <h3 className="text-4xl font-black text-white uppercase tracking-tighter drop-shadow-[0_5px_15px_rgba(0,0,0,1)] transform translate-z-20 font-oswald">
                 {servicesList[activeIndex]?.title}
               </h3>
            </div>
            
          </div>
        </div>
      </div>

    </section>
  );
}
