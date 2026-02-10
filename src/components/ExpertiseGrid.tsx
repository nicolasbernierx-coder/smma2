'use client';
import { useRef } from 'react';

const items = [
  { title: "Design d'Autorité", span: "md:col-span-8", desc: "Des interfaces haute couture conçues pour asseoir votre crédibilité dès la première seconde." },
  { title: "Vitesse Pure", span: "md:col-span-4", desc: "Performance chirurgicale." },
  { title: "Stratégie", span: "md:col-span-4", desc: "Data-driven marketing." },
  { title: "Infrastructures Digitales", span: "md:col-span-8", desc: "Nous bâtissons des écosystèmes robustes pour soutenir votre croissance numérique." },
];

export default function ExpertiseGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const cards = document.getElementsByClassName('spotlight-card');
    for (const card of cards as any) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    }
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto" onMouseMove={handleMouseMove} ref={containerRef}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {items.map((item, i) => (
          <div
            key={i}
            className={`${item.span} spotlight-card group bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-12 h-[450px] flex flex-col justify-end transition-all hover:bg-white/[0.04]`}
          >
            <div className="spotlight-overlay" />
            <div className="relative z-10">
                <h3 className="text-4xl font-medium tracking-tighter mb-4">{item.title}</h3>
                <p className="text-zinc-500 font-light text-lg max-w-sm leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}