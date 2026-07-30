import React from "react";

export default function Footer() {
  return (
    <footer className="w-full py-12 bg-secondary text-center relative z-20 border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      <p className="text-secondaryText text-sm tracking-widest uppercase relative z-10">&copy; {new Date().getFullYear()} Shashank Dandotiya. All rights reserved.</p>
    </footer>
  );
}
