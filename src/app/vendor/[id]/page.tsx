"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { db, auth } from "@/lib/firebase";
import { doc, getDoc, collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import { Loader2, CheckCircle2 } from "lucide-react";

export default function VendorProfilePage() {
  const { id } = useParams();
  const { user } = useAuth();
  const router = useRouter();
  const [vendor, setVendor] = useState<any>(null);
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const fetchVendorData = async () => {
      setLoading(true);
      try {
        const vendorDoc = await getDoc(doc(db, "vendors", id as string));
        if (vendorDoc.exists()) {
          setVendor(vendorDoc.data());
          
          // Fetch services
          const servicesSnap = await getDocs(query(collection(db, "services"), where("vendorId", "==", id)));
          setServices(servicesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchVendorData();
  }, [id]);

  const toggleService = (sId: string) => {
    setSelectedServices(prev => 
      prev.includes(sId) ? prev.filter(x => x !== sId) : [...prev, sId]
    );
  };

  const handleBooking = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    if (!bookingDate || selectedServices.length === 0) return;

    setBookingLoading(true);
    try {
      await addDoc(collection(db, "bookings"), {
        vendorId: id,
        userId: user.uid,
        userName: user.displayName,
        services: selectedServices,
        date: bookingDate,
        status: "pending",
        totalAmount: selectedServices.reduce((acc, curr) => {
          const s = services.find(srv => srv.id === curr);
          return acc + (s?.price || 0);
        }, 0),
        currency: "INR",
        createdAt: new Date().toISOString(),
      });
      setBookingSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className="bg-surface-container-lowest min-h-screen font-body relative overflow-hidden">
      <div className="relative h-[60vh] w-full overflow-hidden bg-surface-container-low animate-pulse"></div>
      <main className="max-w-7xl mx-auto px-8 py-24 grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-24">
          <section className="space-y-4">
            <div className="h-4 w-24 bg-white/5 rounded"></div>
            <div className="h-12 w-full bg-white/5 rounded-lg"></div>
            <div className="h-12 w-3/4 bg-white/5 rounded-lg"></div>
          </section>
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-48 rounded-[2rem] bg-surface-container-low animate-pulse"></div>
            ))}
          </section>
        </div>
        <aside>
          <div className="h-96 rounded-[2.5rem] bg-surface-container-low animate-pulse"></div>
        </aside>
      </main>
    </div>
  );

  if (!vendor) return <div>Vendor not found</div>;

  return (
    <div className="bg-surface-container-lowest min-h-screen font-body relative overflow-hidden">
      {/* Cinematic Header */}
      <header className="relative h-[60vh] w-full overflow-hidden">
        <Image 
          src={vendor.coverImage || "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop"} 
          alt={vendor.name} 
          fill
          priority={true}
          sizes="100vw"
          className="object-cover scale-105 blur-[2px]" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/40 to-transparent"></div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-7xl px-8 flex flex-col md:flex-row items-end justify-between gap-8">
           <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/30 text-secondary text-[10px] font-bold uppercase tracking-widest">
                 Certified Event Architect
              </div>
              <h1 className="text-6xl md:text-8xl font-headline font-black tracking-tighter text-on-surface leading-[0.9]">{vendor.name}</h1>
              <div className="flex items-center gap-6 text-on-surface-variant font-label text-xs uppercase tracking-widest">
                 <span className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[18px]">location_on</span> {vendor.city || "Delhi"}</span>
                 <span className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[18px]">grade</span> {vendor.rating || "4.9"} (120+ Verifications)</span>
                 <span className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[18px]">verified</span> Verified Agency</span>
              </div>
           </div>

           <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-3xl flex items-center gap-10">
              <div className="text-center">
                 <div className="font-label text-xs uppercase tracking-widest text-[#46F5E0] mb-2">Starting at</div>
                 <div className="text-4xl font-headline font-black tracking-tight text-white mb-1">₹{vendor.startingPrice?.toLocaleString('en-IN') || "1,25,000"}</div>
                 <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-label">Per Complete Event Aura</div>
              </div>
           </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-24 grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-24">
          {/* Mission Scope */}
          <section>
            <h2 className="font-headline text-xs font-bold uppercase tracking-[0.3em] text-primary mb-8">Mission Scope</h2>
            <p className="text-2xl text-on-surface-variant leading-relaxed font-body font-light">
              "{vendor.description}"
            </p>
          </section>

          {/* Service Matrix */}
          <section>
            <h2 className="font-headline text-xs font-bold uppercase tracking-[0.3em] text-secondary mb-12">Service Matrix</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map(service => (
                <div 
                  key={service.id}
                  onClick={() => toggleService(service.id)}
                  className={`group p-8 rounded-[2rem] border transition-all duration-500 cursor-pointer ${selectedServices.includes(service.id) ? 'bg-primary/20 border-primary shadow-[0_0_30px_rgba(218,185,255,0.2)]' : 'bg-surface-container-low border-white/5 hover:border-secondary'}`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <span className={`material-symbols-outlined text-3xl ${selectedServices.includes(service.id) ? 'text-primary' : 'text-on-surface-variant group-hover:text-secondary'}`}>
                      {service.icon || 'star'}
                    </span>
                    <div className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors ${selectedServices.includes(service.id) ? 'bg-primary border-primary' : 'border-outline-variant/30 group-hover:border-secondary'}`}>
                       {selectedServices.includes(service.id) && <span className="material-symbols-outlined text-[14px] text-on-primary">check</span>}
                    </div>
                  </div>
                  <h3 className="font-headline text-xl font-bold mb-2">{service.name}</h3>
                  <p className="text-on-surface-variant text-sm mb-6 leading-relaxed italic line-clamp-2">"{service.description || "Designed for premium events."}"</p>
                  <div className="text-2xl font-black text-on-surface tracking-tight">₹{service.price?.toLocaleString('en-IN') || "25,000"}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Tactical Interaction Panel */}
        <aside className="relative">
          <div className="sticky top-32 p-8 md:p-10 rounded-[2.5rem] bg-surface-container-low border border-outline-variant/20 shadow-2xl overflow-hidden group">
            <div className="absolute top-0 right-0 p-8">
              <span className="material-symbols-outlined text-6xl text-primary opacity-5 group-hover:opacity-10 transition-opacity">event_available</span>
            </div>
            
            <h3 className="font-headline text-2xl font-bold mb-2">Request Synthesis</h3>
            <p className="text-on-surface-variant text-sm mb-10">Configure your event metadata to initialize planning.</p>

            <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); handleBooking(); }}>
              <div className="space-y-3">
                <label className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">Select Celestial Date</label>
                <div className="relative">
                   <input 
                    type="date" 
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant/20 rounded-xl py-3 px-12 text-sm focus:ring-1 focus:ring-secondary focus:border-secondary transition-all outline-none text-white invert-[0.9] md:invert-0" 
                  />
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-secondary text-[20px]">calendar_today</span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-surface-container-lowest/50 border border-outline-variant/10 space-y-4">
                 <div className="flex justify-between text-xs font-label uppercase tracking-widest text-on-surface-variant">
                    <span>Aura Synthesis</span>
                    <span>{selectedServices.length} Components</span>
                 </div>
                 <div className="text-4xl font-headline font-black tracking-tight text-white">
                  ₹{selectedServices.reduce((acc, curr) => acc + (services.find(s => s.id === curr)?.price || 0), 0).toLocaleString('en-IN')}
                 </div>
              </div>

              <button 
                type="submit"
                disabled={bookingLoading || bookingSuccess || selectedServices.length === 0}
                className="w-full relative overflow-hidden group py-5 rounded-2xl bg-gradient-to-r from-primary to-secondary text-on-primary font-label text-[11px] uppercase tracking-[0.3em] font-bold shadow-[0_8px_32px_rgba(218,185,255,0.2)] hover:shadow-[0_8px_40px_rgba(70,245,224,0.3)] transition-all duration-500 flex items-center justify-center gap-3"
              >
                {bookingLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : bookingSuccess ? "Request Dispatched" : "Initialize Booking"}
                {!bookingLoading && !bookingSuccess && <span className="material-symbols-outlined text-[18px]">bolt</span>}
                {bookingSuccess && <CheckCircle2 className="w-5 h-5" />}
              </button>
            </form>
            
            {bookingSuccess && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-center text-sm font-label uppercase tracking-widest text-secondary"
              >
                Access granted. Review status in dashboard.
              </motion.p>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}
