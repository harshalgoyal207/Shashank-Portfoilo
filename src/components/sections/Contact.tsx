"use client";
import React from "react";
import { Instagram, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section className="relative w-full min-h-screen bg-background flex flex-col items-center justify-center z-20 overflow-hidden">
      {/* Massive Background Title */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none overflow-hidden">
        <h2 className="text-[15vw] font-black tracking-tighter leading-none whitespace-nowrap text-white text-center">
          LET'S CREATE<br/>SOMETHING<br/>UNFORGETTABLE
        </h2>
      </div>

      <div className="z-10 w-full max-w-4xl px-8 flex flex-col items-center">
        <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase mb-16 text-center drop-shadow-[0_0_20px_rgba(0,0,0,1)] font-oswald">
          Let's Connect
        </h2>

        <div className="w-full relative group cursor-none">
          <div className="absolute -inset-1 bg-white/10 rounded-[2rem] blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-full bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-[2rem] p-12 flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl">
            
            <div className="flex flex-col text-center md:text-left font-oswald">
              <h3 className="text-4xl font-black text-white mb-2 tracking-wide uppercase">Shashank Dandotiya</h3>
              <p className="text-white/50 uppercase tracking-widest text-sm">Professional Video Editor</p>
            </div>

            <div className="flex flex-col md:flex-row gap-6 font-oswald tracking-widest">
              <a 
                href="https://instagram.com/shashankdandotiya012" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center gap-4 px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-black transition-all duration-300 group/btn"
              >
                <Instagram className="w-6 h-6 text-white group-hover/btn:text-black transition-colors" />
                <span className="font-medium uppercase">@shashankdandotiya012</span>
              </a>

              <a 
                href="tel:7389258073" 
                className="flex items-center justify-center gap-4 px-8 py-4 rounded-full bg-white/10 border border-white/20 hover:bg-white hover:text-black transition-all duration-300 group/btn"
              >
                <Phone className="w-6 h-6 text-white group-hover/btn:text-black transition-colors" />
                <span className="font-medium uppercase">7389258073</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
