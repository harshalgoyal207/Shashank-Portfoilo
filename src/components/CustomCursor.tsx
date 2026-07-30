"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    // Use quickSetter for extreme 0-latency performance
    const setCursorX = gsap.quickSetter(cursor, "x", "px");
    const setCursorY = gsap.quickSetter(cursor, "y", "px");
    const setFollowerX = gsap.quickSetter(follower, "x", "px");
    const setFollowerY = gsap.quickSetter(follower, "y", "px");

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Update primary cursor instantly outside of rAF for zero input lag
      setCursorX(mouseX);
      setCursorY(mouseY);
    };

    window.addEventListener("mousemove", onMouseMove);

    const render = () => {
      // Follower has a spring/lerp effect (Trailing effect)
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;

      setFollowerX(followerX);
      setFollowerY(followerY);

      requestAnimationFrame(render);
    };
    render();

    // Add magnetic hover effect for interactables
    const handleHover = () => {
      gsap.to(follower, { scale: 2, duration: 0.3, ease: "power2.out", backgroundColor: "rgba(255,255,255,1)", border: "none" });
      gsap.to(cursor, { scale: 0, duration: 0.3 });
    };

    const handleHoverOut = () => {
      gsap.to(follower, { scale: 1, duration: 0.3, ease: "power2.out", backgroundColor: "transparent", border: "1px solid rgba(255,255,255,0.5)" });
      gsap.to(cursor, { scale: 1, duration: 0.3 });
    };

    // Attach to all highly interactive elements
    const interactables = document.querySelectorAll("a, button, .service-item, video, .hover-trigger");
    interactables.forEach((el) => {
      el.addEventListener("mouseenter", handleHover);
      el.addEventListener("mouseleave", handleHoverOut);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      interactables.forEach((el) => {
        el.removeEventListener("mouseenter", handleHover);
        el.removeEventListener("mouseleave", handleHoverOut);
      });
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-8 h-8 bg-white rounded-full pointer-events-none z-[9999] flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
      />
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-12 h-12 border border-white/50 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2"
      />
    </>
  );
}
