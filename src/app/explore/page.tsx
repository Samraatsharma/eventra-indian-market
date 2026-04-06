"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, query, getDocs, where } from "firebase/firestore";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { VendorCardSkeleton } from "@/components/skeletons";

const CATEGORIES = ["All", "Wedding", "Birthday", "Catering", "Decoration"];
const CITIES = ["All", "Delhi", "Mumbai", "Bhopal", "Indore", "Bangalore"];

const FALLBACK_VENDORS = [
  {
    id: "demo_1",
    name: "Grand Palace Decorators",
    city: "Delhi",
    category: "Wedding",
    description: "Delhi's premier high-end floral architects specializing in royal destination weddings and celestial decor themes.",
    rating: 4.9,
    startingPrice: 150000,
    coverImage: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "demo_2",
    name: "Swaad Catering Elite",
    city: "Mumbai",
    category: "Catering",
    description: "Michelin-inspired Indian coastal cuisine and global molecular gastronomy for Mumbai's elite high-rise gatherings.",
    rating: 4.8,
    startingPrice: 75000,
    coverImage: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "demo_3",
    name: "Neon Lights Events",
    city: "Bhopal",
    category: "Birthday",
    description: "High-tech birthday experiences with 3D projection mapping and futuristic themes for the next generation.",
    rating: 4.7,
    startingPrice: 45000,
    coverImage: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function ExplorePage() {
  const [vendors, setVendors] = useState<any[]>(FALLBACK_VENDORS);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [city, setCity] = useState("All");

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        let q = query(collection(db, "vendors"));
        
        if (category !== "All") {
          q = query(q, where("category", "==", category));
        }
        if (city !== "All") {
           q = query(q, where("city", "==", city));
        }

        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as any[];
        
        // Final filter for search on client-side for simplicity
        const filtered = (data.length > 0 ? data : FALLBACK_VENDORS).filter(v => 
          v.name.toLowerCase().includes(search.toLowerCase()) ||
          v.description.toLowerCase().includes(search.toLowerCase())
        );
        
        // Apply category/city filters to fallback if no data from Firestore
        const finalData = data.length > 0 ? filtered : filtered.filter(v => 
          (category === "All" || v.category === category) &&
          (city === "All" || v.city === city)
        );

        setVendors(finalData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchVendors();
  }, [category, city, search]);

  return (
    <div className="flex min-h-screen bg-surface-container-lowest font-body">
      {/* Stellar Navigation Sidebar */}
      <aside className="hidden lg:flex flex-col w-[320px] fixed h-[calc(100vh-80px)] top-20 left-0 p-8 border-r border-white/5 bg-surface-container-lowest/50 backdrop-blur-3xl z-20 overflow-y-auto">
        <div className="mb-10">
          <h2 className="font-headline text-xs font-bold uppercase tracking-[0.3em] text-on-surface-variant mb-6">Neural Filter</h2>
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Search vendors..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl py-3 px-10 text-sm focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none"
            />
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">search</span>
          </div>
        </div>

        <div className="mb-10">
           <h3 className="font-headline text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-4">Event Archetype</h3>
           <div className="flex flex-col gap-2">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`text-left px-4 py-2.5 rounded-lg text-sm transition-all ${category === cat ? 'bg-primary/10 text-primary border border-primary/20' : 'text-on-surface-variant hover:bg-white/5'}`}
                >
                  {cat}
                </button>
              ))}
           </div>
        </div>

        <div className="mb-10">
           <h3 className="font-headline text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-4">Territory</h3>
           <div className="flex flex-col gap-2">
              {CITIES.map(c => (
                <button 
                  key={c}
                  onClick={() => setCity(c)}
                  className={`text-left px-4 py-2.5 rounded-lg text-sm transition-all ${city === c ? 'bg-secondary/10 text-secondary border border-secondary/20' : 'text-on-surface-variant hover:bg-white/5'}`}
                >
                  {c}
                </button>
              ))}
           </div>
        </div>
      </aside>

      {/* Main Vendor Grid */}
      <main className="flex-1 lg:ml-[320px] p-8 md:p-12">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_8px_#46f5e0]"></span>
            <span className="font-label text-[10px] uppercase tracking-widest text-secondary">Discovery Protocol Active</span>
          </div>
          <h1 className="font-headline text-5xl font-black tracking-tight mb-2">Explore the Extraordinary</h1>
          <p className="text-on-surface-variant text-lg">Connecting you with the premier architects of Indian celebrations.</p>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <VendorCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            <AnimatePresence>
              {vendors.map((vendor, idx) => (
                <VendorCard key={vendor.id} vendor={vendor} index={idx} />
              ))}
            </AnimatePresence>
            {vendors.length === 0 && (
              <div className="col-span-full py-32 text-center border border-dashed border-outline-variant/20 rounded-[3rem]">
                <span className="material-symbols-outlined text-6xl text-outline-variant/30 mb-4">search_off</span>
                <p className="text-on-surface-variant">No vendors found in this coordinate. Try adjusting your metadata filters.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

function VendorCard({ vendor, index }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.02 }}
      className="group relative bg-surface-container-low/40 border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-primary/30 transition-all duration-500 shadow-2xl"
    >
      <div className="h-64 relative overflow-hidden">
        <Image 
          src={vendor.coverImage || "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop"} 
          alt={vendor.name} 
          fill
          priority={index < 2}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent"></div>
        <div className="absolute bottom-4 left-6 flex items-center gap-2">
           <div className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white">
              {vendor.category}
           </div>
        </div>
        <div className="absolute top-4 right-6">
           <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-[10px] font-bold">
              <span className="material-symbols-outlined text-[14px]">star</span>
              {vendor.rating || "4.9"}
           </div>
        </div>
      </div>

      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-headline text-2xl font-bold tracking-tight text-on-surface">{vendor.name}</h3>
        </div>
        <div className="flex items-center gap-2 text-on-surface-variant text-xs mb-6">
          <span className="material-symbols-outlined text-[16px] text-secondary">location_on</span>
          {vendor.city || "Delhi"}
        </div>
        <p className="text-on-surface-variant text-sm line-clamp-2 mb-8 leading-relaxed italic">
          "{vendor.description}"
        </p>
        <div className="flex items-center justify-between pt-6 border-t border-white/5">
          <div>
            <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant block mb-1">Starting From</span>
            <span className="text-2xl font-black text-on-surface">₹{vendor.startingPrice?.toLocaleString('en-IN') || "25,000"}</span>
          </div>
          <Link href={`/vendor/${vendor.id}`} className="p-4 rounded-full bg-surface-container-high border border-outline-variant/30 text-primary hover:bg-primary hover:text-on-primary transition-all duration-300">
             <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
