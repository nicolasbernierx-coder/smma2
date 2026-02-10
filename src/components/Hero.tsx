'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import LightRays from '@/components/LightRays';
// J'ai retiré l'import d'Antigravity

let hasPlayedThisSession = false;

export default function Hero({ onComplete }: { onComplete: () => void }) {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<'waiting' | 'typing' | 'finished'>(hasPlayedThisSession ? 'finished' : 'waiting');
  
  const fullText = "L'ESTHÉTIQUE DU RÉSULTAT";

  useEffect(() => {
    if (hasPlayedThisSession) {
      setText(fullText);
      onComplete();
      return;
    }
    const startTimer = setTimeout(() => setPhase('typing'), 1000);
    return () => clearTimeout(startTimer);
  }, [onComplete]);

  useEffect(() => {
    if (phase === 'typing') {
      let i = 0;
      const interval = setInterval(() => {
        setText(fullText.slice(0, i));
        i++;
        if (i > fullText.length) {
          clearInterval(interval);
          setPhase('finished');
          hasPlayedThisSession = true;
          onComplete();
        }
      }, 80);
      return () => clearInterval(interval);
    }
  }, [phase, onComplete]);

  return (
    // La section est transparente pour laisser voir le fond global
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6">
      
      {/* LIGHT RAYS BACKGROUND */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <LightRays
          raysOrigin="top-center"
          raysColor="#E91E63"
          raysSpeed={1}
          lightSpread={0.5}
          rayLength={3}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0}
          distortion={0}
          fadeDistance={1}
          saturation={1}
        />
      </div>
      
      {/* AURA ATMOSPHÉRIQUE STATIQUE (La touche design) */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
         {/* Une immense forme très floue et très peu opaque avec tes couleurs */}
         <div 
           className="w-[80vw] h-[80vw] rounded-full blur-[180px] opacity-[0.04]"
           style={{
             background: 'radial-gradient(circle at center, var(--accent-purple), transparent 60%)'
           }}
         />
      </div>

      <div className="z-10 text-center select-none flex flex-col items-center">
        
        {/* CAPSULE WEB AGENCY */}
        <AnimatePresence>
          {(phase === 'finished' || hasPlayedThisSession) && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="flex items-center gap-3 px-4 py-1.5 bg-white/[0.02] border border-white/[0.02] backdrop-blur-md rounded-full mb-10"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#4285F4] to-[#E91E63] animate-pulse" />
              <span className="text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase">
                Web Agency — Selection 2026
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* TITRE AVEC POINT DÉGRADÉ */}
        <h1 className="text-[8.5vw] md:text-[7vw] font-medium tracking-tighter text-white leading-none min-h-[1.1em] flex items-center justify-center relative">
          {text}
          {(phase === 'finished' || hasPlayedThisSession) && (
            <span className="text-gradient">.</span>
          )}
          {phase !== 'finished' && (
            <span className="cursor-typing cursor-blink" />
          )}
        </h1>

        {/* SOUS-TITRE ET BOUTONS */}
        <div className="mt-8 flex flex-col items-center">
          <AnimatePresence>
            {(phase === 'finished' || hasPlayedThisSession) && (
              <>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 2, delay: 0.8 }}
                  className="text-zinc-500 text-lg md:text-xl font-light italic font-serif mb-12 tracking-wide"
                >
                  Transformer la vision en actif financier.
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 1.2 }}
                  className="flex flex-col md:flex-row gap-6"
                >
                  {/* Placeholder pour Star Border */}
                  <Link href="/projets" className="px-12 py-5 bg-white text-black text-[11px] font-black tracking-widest rounded-full hover:scale-105 transition-transform uppercase">
                    Consulter les projets
                  </Link>
                  <Link href="/agence" className="px-12 py-5 border border-white/10 text-white text-[11px] font-black tracking-widest rounded-full hover:bg-white/5 transition-all uppercase">
                    Notre expertise
                  </Link>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}