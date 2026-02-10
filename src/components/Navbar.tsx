'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Navbar({ show }: { show: boolean }) {
  return (
    <motion.nav
      initial={{ y: -120, opacity: 0 }}
      animate={show ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-10 left-0 right-0 z-50 flex justify-center px-6 pointer-events-none"
    >
      <div className="bg-white/[0.04] backdrop-blur-3xl border border-white/10 px-8 py-4 rounded-full flex items-center gap-12 pointer-events-auto">
        <Link href="/" className="flex items-center gap-4 border-r border-white/10 pr-8">
          <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center text-black text-[10px] font-black">AA</div>
          <span className="text-[12px] font-bold tracking-tight text-white uppercase italic">Artic / Agouaoui</span>
        </Link>
        <div className="flex gap-10">
          <Link href="/projets" className="text-[10px] font-bold text-white/50 hover:text-white transition-all uppercase tracking-widest">Projets</Link>
          <Link href="/agence" className="text-[10px] font-bold text-white/50 hover:text-white transition-all uppercase tracking-widest">Agence</Link>
        </div>
      </div>
    </motion.nav>
  );
}