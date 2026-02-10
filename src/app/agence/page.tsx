'use client';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';

export default function Agence() {
  return (
    <main className="bg-black min-h-screen pt-48 px-6 pb-20">
      <Navbar show={true} />
      <div className="max-w-6xl mx-auto">
        <section className="grid md:grid-cols-2 gap-24 mb-48">
          <h2 className="text-8xl font-black tracking-tighter leading-[0.7] text-white">LE <br /><span className="text-zinc-800 uppercase">Duo.</span></h2>
          <div className="space-y-12 text-zinc-400 text-xl font-light leading-relaxed">
            <p><strong className="text-white">Marvin Artic</strong> — Expert en ingénierie UX et design haute couture. Son focus est la performance brute et l'élégance technologique.</p>
            <p><strong className="text-white">Abdelmalik Agouaoui</strong> — Stratège en acquisition et copywriting d'autorité. Son focus est la transformation de chaque visite en profit.</p>
          </div>
        </section>

        <section id="contact" className="pt-24 border-t border-zinc-900">
          <h3 className="text-5xl font-medium tracking-tighter mb-20 text-premium">Initier une rencontre.</h3>
          <form className="grid md:grid-cols-2 gap-20">
            <div className="space-y-10">
              <input type="text" placeholder="Nom complet" className="w-full bg-transparent border-b border-zinc-800 py-4 text-2xl outline-none focus:border-white transition-all font-light" />
              <input type="email" placeholder="Email professionnel" className="w-full bg-transparent border-b border-zinc-800 py-4 text-2xl outline-none focus:border-white transition-all font-light" />
            </div>
            <div className="flex flex-col justify-end">
              <button className="bg-white text-black py-10 rounded-full font-black text-xl hover:scale-95 transition-transform uppercase tracking-tighter">
                Envoyer le brief →
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}