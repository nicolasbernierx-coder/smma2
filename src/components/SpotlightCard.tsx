'use client';
import React, { useRef, useState } from 'react';

interface CardProps {
  title: string;
  subtitle: string;
  desc: string;
  icon: React.ReactNode;
  className?: string;
}

export default function SpotlightCard({ title, subtitle, desc, icon, className }: CardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative group rounded-[2.5rem] bg-white/[0.02] border border-white/5 p-10 flex flex-col items-start transition-all duration-700 hover:bg-white/[0.04] overflow-hidden ${className}`}
    >
      {/* Spotlight Allégé : Plus grand, moins opaque, plus diffus */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.04), transparent 60%)`,
        }}
      />

      <div className="mb-8 p-4 bg-white/5 rounded-2xl relative z-10">
        {icon}
      </div>

      <div className="relative z-10 mt-auto">
        <span className="text-[10px] font-bold tracking-[0.3em] text-zinc-600 uppercase mb-3 block">{subtitle}</span>
        <h3 className="text-3xl font-medium tracking-tighter text-white mb-4">{title}</h3>
        <p className="text-zinc-500 text-sm leading-relaxed max-w-[280px]">{desc}</p>
      </div>
    </div>
  );
}