'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import SpotlightCard from '@/components/SpotlightCard';
import { Layout, Rocket, ShieldCheck } from 'lucide-react'; // Pour les icônes

export default function Home() {
  const [showUI, setShowUI] = useState(false);

  return (
    <main className="bg-[#050505] min-h-screen">
      <Navbar show={showUI} />
      <Hero onComplete={() => setShowUI(true)} />
      
      {showUI && (
        <div className="px-6 pb-40">
          {/* PHRASE EDITORIALE (RETOUR STYLE AVANT) */}
          <section className="h-[80vh] flex flex-col items-center justify-center text-center max-w-5xl mx-auto">
             <motion.h2 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1.5 }}
               className="text-5xl md:text-7xl font-light tracking-tight leading-[1.1]"
             >
               <span className="italic font-serif text-white/90">L'autorité numérique</span> <br /> 
               <span className="font-bold tracking-tighter bg-gradient-to-r from-[#4285F4] via-[#9B51E0] to-[#E91E63] bg-clip-text text-transparent">
                 se construit ici.
               </span>
             </motion.h2>
             <motion.div 
               initial={{ height: 0 }}
               whileInView={{ height: 100 }}
               className="mt-16 w-[1.5px] bg-gradient-to-b from-[#9B51E0] to-transparent mx-auto" 
             />
          </section>

          {/* CARTES ORIGINALES AVEC SPOTLIGHT */}
          <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <SpotlightCard 
              icon={<Layout size={24} className="text-[#4285F4]" />}
              title="Design Autoritaire" 
              subtitle="Direction Artistique" 
              desc="Des interfaces qui imposent le respect dès la première seconde."
            />
            <SpotlightCard 
              icon={<Rocket size={24} className="text-[#9B51E0]" />}
              title="Performance Brute" 
              subtitle="Ingénierie Web" 
              desc="Vitesse et stabilité dignes des plus hauts standards mondiaux."
            />
            <SpotlightCard 
              icon={<ShieldCheck size={24} className="text-[#E91E63]" />}
              title="Impact Stratégique" 
              subtitle="Croissance" 
              desc="Transformer votre image en une machine à conversion."
            />
          </section>
        </div>
      )}
    </main>
  );
}