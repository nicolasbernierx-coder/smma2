'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import SpotlightCard from '@/components/SpotlightCard';
import { Layout, Rocket, ShieldCheck, Cpu, Globe } from 'lucide-react';

export default function Home() {
  const [showUI, setShowUI] = useState(false);

  return (
    <main className="min-h-screen">
      <Navbar show={showUI} />
      <Hero onComplete={() => setShowUI(true)} />
      
      {showUI && (
        <div className="px-6 pb-40">
          {/* SECTION PHILOSOPHIE - ON NE TOUCHE PAS */}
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

          {/* GRILLE BENTO MIXTE (Rectangles & Carrés) */}
          <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
            <SpotlightCard 
              className="md:col-span-8 h-[450px]"
              icon={<Layout size={24} className="text-gradient" />}
              title="Design Autoritaire" 
              subtitle="Direction Artistique" 
              desc="Nous créons des interfaces qui capturent l'attention et imposent votre leadership dès le premier regard."
            />
            <SpotlightCard 
              className="md:col-span-4 h-[450px]"
              icon={<Rocket size={24} className="text-gradient" />}
              title="Vitesse" 
              subtitle="Ingénierie" 
              desc="Optimisation radicale pour une expérience instantanée."
            />
            <SpotlightCard 
              className="md:col-span-4 h-[400px]"
              icon={<ShieldCheck size={24} className="text-gradient" />}
              title="Confiance" 
              subtitle="Sécurité" 
              desc="Infrastructures robustes et pérennes."
            />
            <SpotlightCard 
              className="md:col-span-8 h-[400px]"
              icon={<Globe size={24} className="text-gradient" />}
              title="Expansion Globale" 
              subtitle="Stratégie" 
              desc="Déployez votre vision à l'échelle internationale avec une cohérence numérique totale."
            />
          </section>
        </div>
      )}
    </main>
  );
}