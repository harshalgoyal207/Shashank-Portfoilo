"use client";
import React, { useRef, useState } from "react";

export default function Expertise() {
  const [activeIdx, setActiveIdx] = useState(0);

  const expertises = [
    { title: "Video Editing", desc: "Crafting seamless cinematic stories.", color: "bg-black", media: "https://res.cloudinary.com/dopitrpue/video/upload/q_auto,f_auto/v1785443793/My_experts-video_editing_foivkp.mov" },
    { title: "Motion Graphics", desc: "Adding dynamic visual effects.", color: "bg-black", media: "https://res.cloudinary.com/dopitrpue/video/upload/q_auto,f_auto/v1785443768/My_experts_motion_graphic_fe6tjw.mp4" },
    { title: "Graphic Designing", desc: "Creating striking visual identities.", color: "bg-black", media: "https://res.cloudinary.com/dopitrpue/image/upload/q_auto,f_auto/v1785446830/my_expertise_graphic_design_mmqdrx.jpg" }
  ];

  return (
    <section className="relative w-full bg-black flex flex-col items-center py-32 z-20 border-y border-white/10">
      
      <div className="w-full text-center mb-16">
        <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase drop-shadow-[0_0_20px_rgba(0,0,0,1)] font-oswald">
          My <span className="text-white/50">Expertise</span>
        </h2>
      </div>

      <div className="w-full max-w-7xl h-auto md:h-[60vh] flex flex-col md:flex-row gap-4 md:gap-2 px-4 md:px-8">
        {expertises.map((exp, idx) => {
          const isActive = activeIdx === idx;
          return (
            <div 
              key={idx}
              className={`relative rounded-3xl overflow-hidden cursor-none transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group h-[30vh] md:h-auto w-full md:w-auto ${isActive ? 'md:flex-grow-[4]' : 'md:flex-grow-[1]'}`}
              onMouseEnter={() => setActiveIdx(idx)}
            >
              {/* Background Media */}
              <div className="absolute inset-0 bg-transparent flex items-center justify-center">
                {exp.media.endsWith('.mp4') || exp.media.endsWith('.mov') ? (
                  <video 
                    src={exp.media} 
                    preload="auto"
                    autoPlay loop muted playsInline 
                    className={`w-full h-full object-cover md:object-contain transition-all duration-1000 opacity-100 scale-100 grayscale-0 ${isActive ? 'md:scale-105 md:opacity-100 md:grayscale-0' : 'md:scale-100 md:opacity-30 md:grayscale'}`} 
                  />
                ) : (
                  <img 
                    src={exp.media} 
                    fetchPriority="high"
                    alt={exp.title} 
                    className={`w-full h-full object-cover md:object-contain transition-all duration-1000 opacity-100 scale-100 grayscale-0 ${isActive ? 'md:scale-105 md:opacity-100 md:grayscale-0' : 'md:scale-100 md:opacity-30 md:grayscale'}`} 
                  />
                )}
              </div>
              
              {/* Colored Overlay (Only visible when inactive on desktop) */}
              <div className={`absolute inset-0 transition-opacity duration-500 mix-blend-overlay ${exp.color} opacity-0 ${isActive ? 'md:opacity-0' : 'md:opacity-40'}`}></div>
              <div className={`absolute inset-0 transition-opacity duration-500 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 ${isActive ? 'md:opacity-0' : 'md:opacity-100'}`}></div>

              {/* Content */}
              <div className={`absolute bottom-0 left-0 p-6 md:p-8 flex flex-col justify-end w-full h-full transition-all duration-500 opacity-100 translate-y-0 ${isActive ? 'md:opacity-100 md:translate-y-0' : 'md:opacity-0 md:translate-y-10'}`}>
                <h3 className="text-3xl md:text-6xl font-black text-white uppercase tracking-tighter whitespace-nowrap" style={{ textShadow: '0px 4px 20px rgba(0,0,0,0.9), 0px 0px 10px rgba(0,0,0,0.8)' }}>
                  {exp.title}
                </h3>
                <p className="text-sm md:text-xl text-white font-light mt-1 md:mt-2" style={{ textShadow: '0px 2px 10px rgba(0,0,0,0.9)' }}>
                  {exp.desc}
                </p>
              </div>
              
              {/* Vertical Title (hidden on mobile, shown on collapsed desktop) */}
              <div className={`hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 transition-opacity duration-300 ${isActive ? 'opacity-0' : 'opacity-100'}`}>
                 <span className="text-3xl font-black text-white/50 uppercase tracking-widest whitespace-nowrap">{exp.title}</span>
              </div>

            </div>
          );
        })}
      </div>
      
    </section>
  );
}
