'use client';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';

const projects = [
  { id: '01', title: "E-BTP Global", cat: "Branding & Strategy", col: "md:col-span-8" },
  { id: '02', title: "Luxury Real Estate", cat: "Performance Web", col: "md:col-span-4" },
  { id: '03', title: "SaaS Analytics", cat: "UX Masterpiece", col: "md:col-span-4" },
  { id: '04', title: "Nexus Core", cat: "Digital Ecosystem", col: "md:col-span-8" },
];

export default function Projets() {
  return (
    <main className="bg-black min-h-screen pt-48 pb-20 px-6">
      <Navbar show={true} />
      <div className="max-w-7xl mx-auto">
        <header className="mb-24">
          <span className="text-zinc-600 font-mono text-[10px] tracking-[0.4em] uppercase mb-4 block">Archive d'Excellence</span>
          <h2 className="text-7xl font-bold tracking-tighter italic text-white leading-none">Projets.</h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {projects.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              className={`${p.col} bg-zinc-900/30 border border-white/5 rounded-[3rem] h-[500px] p-12 flex flex-col justify-end group cursor-pointer relative overflow-hidden transition-all hover:bg-zinc-900/50`}
            >
              <div className="z-10">
                <span className="text-zinc-500 text-[10px] font-bold tracking-widest uppercase mb-4 block">{p.id} // {p.cat}</span>
                <h3 className="text-4xl font-medium tracking-tighter group-hover:italic transition-all">{p.title}</h3>
              </div>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}