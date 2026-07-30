"use client";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Achievements() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray('.counter');
      counters.forEach((counter: any) => {
        const target = parseFloat(counter.getAttribute('data-target'));
        gsap.to(counter, {
          innerHTML: target,
          duration: 3,
          ease: "power3.out",
          snap: { innerHTML: 1 },
          scrollTrigger: {
            trigger: counter,
            start: "top 80%",
          },
          onUpdate: function() {
            if (counter.getAttribute('data-suffix')) {
              counter.innerHTML = Math.round(parseFloat(counter.innerHTML)) + counter.getAttribute('data-suffix');
            } else {
              counter.innerHTML = Math.round(parseFloat(counter.innerHTML));
            }
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-32 bg-background border-y border-white/5 relative z-20 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none opacity-20">
        <div className="w-[800px] h-[300px] bg-accent/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-16 text-center relative z-10">
        <div className="flex flex-col items-center">
          <span className="text-[20vw] md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-t from-white/10 to-white counter" data-target="100" data-suffix="+">0</span>
          <span className="text-xl text-accent uppercase tracking-widest mt-4">Creators</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[20vw] md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-t from-white/10 to-white counter" data-target="500" data-suffix="+">0</span>
          <span className="text-xl text-softPurple uppercase tracking-widest mt-4">Projects</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[20vw] md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-t from-white/10 to-white counter" data-target="100" data-suffix="M+">0</span>
          <span className="text-xl text-white uppercase tracking-widest mt-4">Views Generated</span>
        </div>
      </div>
    </section>
  );
}
