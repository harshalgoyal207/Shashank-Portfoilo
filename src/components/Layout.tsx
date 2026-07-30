"use client";
import { ReactLenis } from '@studio-freight/react-lenis';
import CustomCursor from './ui/CustomCursor';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root>
      <CustomCursor />
      {children}
    </ReactLenis>
  );
}
