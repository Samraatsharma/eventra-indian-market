"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Cinematic Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-32 pb-20 max-w-7xl mx-auto overflow-hidden">
        <div className="text-center z-10 max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-label uppercase tracking-[0.2em] mb-8"
          >
            The Next Generation of Curation — India Edition
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-headline font-extrabold tracking-[-0.04em] text-on-surface mb-8 leading-[0.95]"
          >
            Plan Your Perfect Event — <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary drop-shadow-[0_0_15px_rgba(70,245,224,0.3)]">Without the Chaos</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-on-surface-variant text-lg md:text-xl max-w-2xl mx-auto mb-12 font-body"
          >
            From grand weddings in Delhi to corporate summits in Mumbai, Eventra connects you with world-class planners, decorators, and caterers in one seamless experience.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link href="/explore" className="mesh-gradient-btn px-10 py-4 rounded-full font-bold text-on-primary-container text-lg">
              Explore Services
            </Link>
            <button className="group px-10 py-4 rounded-full font-bold border border-outline-variant/30 hover:bg-white/5 transition-all text-on-surface flex items-center gap-2">
              How it Works
              <span className="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </motion.div>
        </div>

        {/* Floating Category Cards (Asymmetric Orbital Layout) */}
        <div className="relative w-full mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <CategoryCard 
            title="Royal Indian Weddings" 
            desc="Celestial ceremonies designed with astronomical precision and timeless grace."
            image="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop"
            icon="auto_awesome"
            color="primary"
            extraClass="lg:mt-12"
            priority={true}
          />
          <CategoryCard 
            title="Birthday Bashes" 
            desc="High-energy atmospheres for grand celebrations and intimate parties."
            image="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=2070&auto=format&fit=crop"
            icon="diamond"
            color="secondary"
            priority={true}
          />
          <CategoryCard 
            title="Luxury Catering" 
            desc="Signature Indian flavors and global molecular gastronomy for elite gatherings."
            image="https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop"
            icon="rocket_launch"
            color="primary"
            extraClass="lg:mt-8"
          />
          <CategoryCard 
            title="Premium Decoration" 
            desc="Futuristic florals and themed decor that redefine event boundaries."
            image="https://images.unsplash.com/photo-1478147427282-58a87a120781?q=80&w=2070&auto=format&fit=crop"
            icon="celebration"
            color="secondary"
            extraClass="lg:mt-16"
          />
        </div>
      </section>

      {/* Bento Section: Technical Precision */}
      <section className="max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-surface-container-low rounded-[2.5rem] p-12 relative overflow-hidden flex flex-col justify-end min-h-[400px]">
            <div className="absolute top-0 right-0 p-8">
              <span className="material-symbols-outlined text-6xl text-secondary opacity-20">all_inclusive</span>
            </div>
            <h2 className="font-headline text-4xl font-extrabold mb-6">Seamless Vendor Synergy</h2>
            <p className="text-on-surface-variant max-w-md">Our algorithm pairs your vision with the perfect cluster of vendors in Delhi, Mumbai, and beyond, ensuring a cohesive aesthetic across every touchpoint.</p>
          </div>
          <div className="bg-surface-container-high rounded-[2.5rem] p-12 flex flex-col justify-between hover:bg-surface-bright transition-colors duration-300">
            <span className="material-symbols-outlined text-primary text-5xl">visibility</span>
            <div>
              <h3 className="font-headline text-2xl font-bold mb-4">Real-time Visualization</h3>
              <p className="text-on-surface-variant text-sm text-balance">Experience your event layout in 3D before a single guest arrives at the venue.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function CategoryCard({ title, desc, image, icon, color, extraClass, priority }: any) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`group relative bg-surface-container/40 backdrop-blur-xl border border-white/5 rounded-[2rem] p-8 transition-all duration-500 overflow-hidden ${extraClass} ${color === 'primary' ? 'hover:border-primary/40' : 'hover:border-secondary/40'}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br transition-opacity opacity-0 group-hover:opacity-100 ${color === 'primary' ? 'from-primary/10' : 'from-secondary/10'} to-transparent`}></div>
      <div className="relative z-10">
        <span className={`material-symbols-outlined text-4xl mb-6 ${color === 'primary' ? 'text-primary' : 'text-secondary'}`}>{icon}</span>
        <h3 className="font-headline text-2xl font-bold mb-4">{title}</h3>
        <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">{desc}</p>
        <div className="h-[120px] rounded-xl bg-surface-container-high overflow-hidden relative">
          <Image 
            src={image} 
            alt={title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover group-hover:scale-110 transition-transform duration-700" 
          />
        </div>
      </div>
    </motion.div>
  );
}
