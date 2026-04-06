"use client";

import { useState, useEffect } from "react";
import { db, auth } from "@/lib/firebase";
import { collection, query, where, getDocs, doc, updateDoc, onSnapshot } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Loader2, TrendingUp, Users, Calendar, Wallet } from "lucide-react";
import { StatCardSkeleton } from "@/components/skeletons";

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalBookings: 0, revenue: 0, activeClients: 0, growth: 12.5 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const router = useRouter();

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push("/login");
      return;
    }

    // Role check and data fetch
    // Real-time listener for bookings
    const q = query(collection(db, "bookings"), where("vendorId", "==", user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as any[];
      setBookings(data);
      
      const revenue = data.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);
      setStats({
         totalBookings: data.length,
         revenue: revenue,
         activeClients: [...new Set(data.map(b => b.userId))].length,
         growth: 12.5
      });
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, authLoading, router]);

  const updateStatus = async (bookingId: string, status: string) => {
    try {
      await updateDoc(doc(db, "bookings", bookingId), { status });
    } catch (err) {
      console.error(err);
    }
  };

  if (authLoading || loading) return (
     <div className="min-h-screen flex items-center justify-center bg-surface-container-lowest">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
     </div>
  );

  return (
    <div className="flex min-h-screen bg-surface-container-lowest font-body overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-[100px] md:w-[280px] border-r border-white/5 flex flex-col p-6 items-center md:items-stretch bg-surface-container-lowest/50 backdrop-blur-3xl fixed h-[calc(100vh-80px)] top-20 left-0 z-20">
         <div className="mb-12 hidden md:block">
            <h2 className="font-headline text-[10px] font-bold uppercase tracking-[0.3em] text-on-surface-variant mb-6 px-4">Core Telemetry</h2>
            <nav className="space-y-2">
               <SidebarLink icon="dashboard" label="Neural Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
               <SidebarLink icon="event_note" label="Event Logistics" active={activeTab === 'bookings'} onClick={() => setActiveTab('bookings')} />
               <SidebarLink icon="payments" label="Financial Flux" active={activeTab === 'finance'} onClick={() => setActiveTab('finance')} />
               <SidebarLink icon="settings" label="System Config" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
            </nav>
         </div>

         <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-primary/10 via-secondary/10 to-transparent border border-white/5 hidden md:block">
            <div className="flex items-center gap-3 mb-4">
               <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#46f5e0]"></div>
               <span className="font-label text-[10px] uppercase tracking-widest text-[#46F5E0]">Architect Status: Elite</span>
            </div>
            <p className="text-[10px] text-on-surface-variant leading-relaxed">System performance is exceeding parameters.</p>
         </div>
      </aside>

      {/* Main Analysis Pane */}
      <main className="flex-1 ml-[100px] md:ml-[280px] p-8 md:p-12 overflow-y-auto pt-32 md:pt-12">
         <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
            <div className="space-y-2">
               <div className="flex items-center gap-2">
                  <span className="font-label text-[10px] uppercase tracking-widest text-primary">Protocol Dashboard</span>
                  <span className="material-symbols-outlined text-[14px] text-primary">verified</span>
               </div>
               <h1 className="font-headline text-5xl font-black tracking-tight text-on-surface">Vendor Intelligence</h1>
               <p className="text-on-surface-variant text-lg">Real-time analytical interface for {user?.displayName || "Architect"}.</p>
            </div>
            <div className="flex items-center gap-4">
               <button className="px-6 py-2.5 rounded-xl bg-surface-container-high border border-outline-variant/30 text-[11px] font-label uppercase tracking-widest hover:bg-surface-bright transition-all">Broadcast Update</button>
               <button className="px-6 py-2.5 rounded-xl bg-primary text-on-primary text-[11px] font-label uppercase tracking-widest font-bold shadow-[0_0_20px_rgba(218,185,255,0.3)] hover:scale-105 transition-all">New Service</button>
            </div>
         </header>

         {/* Diagnostic Widgets */}
         <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
            {loading ? (
              <>
                <StatCardSkeleton />
                <StatCardSkeleton />
                <StatCardSkeleton />
                <StatCardSkeleton />
              </>
            ) : (
              <>
                <StatCard label="Total Revenue" value={`₹${stats.revenue.toLocaleString('en-IN')}`} icon="wallet" color="primary" trend="+14.2%" />
                <StatCard label="Active Clients" value={stats.activeClients} icon="group" color="secondary" trend="+5.1%" />
                <StatCard label="Event Density" value={stats.totalBookings} icon="stacked_bar_chart" color="primary" trend="+8.4%" />
                <StatCard label="Customer Satisfaction" value="4.9/5" icon="verified" color="secondary" trend="Elite" />
              </>
            )}
         </section>

         {/* Event Transmission Log (Bookings) */}
         <section className="bg-surface-container/30 border border-white/5 rounded-[3rem] overflow-hidden backdrop-blur-3xl shadow-2xl">
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
               <h3 className="font-headline text-xl font-bold tracking-tight">Transmission Log (Recent Requests)</h3>
               <div className="flex gap-4">
                  <span className="font-label text-[10px] uppercase tracking-widest text-[#46F5E0] bg-secondary/10 px-4 py-1.5 rounded-full border border-secondary/20 flex items-center gap-2">
                     <span className="material-symbols-outlined text-[14px]">sensors</span> Active Stream
                  </span>
               </div>
            </div>

            <div className="overflow-x-auto">
               <table className="w-full">
                  <thead className="bg-white/2">
                     <tr>
                        <th className="text-left py-4 px-8 font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Client Identifier</th>
                        <th className="text-left py-4 px-8 font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Event Coordinates</th>
                        <th className="text-left py-4 px-8 font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Economic Flow</th>
                        <th className="text-left py-4 px-8 font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Protocol Status</th>
                        <th className="text-right py-4 px-8 font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Actions</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                     {bookings.map(booking => (
                        <tr key={booking.id} className="hover:bg-white/2 transition-colors group">
                           <td className="py-6 px-8">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 rounded-full bg-surface-variant text-primary flex items-center justify-center font-bold">{booking.userName?.[0]}</div>
                                 <div>
                                    <div className="text-sm font-bold text-on-surface">{booking.userName}</div>
                                    <div className="text-[10px] text-on-surface-variant uppercase tracking-widest">Client Node</div>
                                 </div>
                              </div>
                           </td>
                           <td className="py-6 px-8 text-sm text-on-surface-variant">{booking.date}</td>
                           <td className="py-6 px-8 font-bold text-on-surface tracking-tight">₹{booking.totalAmount?.toLocaleString('en-IN')}</td>
                           <td className="py-6 px-8">
                              <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                                 booking.status === 'confirmed' ? 'bg-secondary/10 border-secondary text-secondary' : 
                                 booking.status === 'pending' ? 'bg-primary/10 border-primary text-primary' : 
                                 'bg-white/5 border-white/10 text-on-surface-variant'
                              }`}>
                                 {booking.status}
                              </span>
                           </td>
                           <td className="py-6 px-8 text-right">
                              <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                 <button onClick={() => updateStatus(booking.id, 'confirmed')} className="w-8 h-8 rounded-lg bg-secondary/20 border border-secondary/30 text-secondary flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-all"><span className="material-symbols-outlined text-[18px]">check</span></button>
                                 <button onClick={() => updateStatus(booking.id, 'rejected')} className="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/30 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"><span className="material-symbols-outlined text-[18px]">close</span></button>
                                 <button className="w-8 h-8 rounded-lg bg-surface-container-high border border-outline-variant/30 text-on-surface flex items-center justify-center hover:bg-surface-bright transition-all"><span className="material-symbols-outlined text-[18px]">more_vert</span></button>
                              </div>
                           </td>
                        </tr>
                     ))}
                     {bookings.length === 0 && (
                        <tr>
                           <td colSpan={5} className="py-20 text-center text-on-surface-variant text-sm font-label uppercase tracking-widest italic opacity-40">No event transmissions detected in current window.</td>
                        </tr>
                     )}
                  </tbody>
               </table>
            </div>
         </section>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active, onClick }: any) {
   return (
      <button 
         onClick={onClick}
         className={`w-full flex items-center gap-4 px-6 py-3.5 rounded-2xl transition-all duration-300 font-manrope tracking-tight text-sm ${active ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_20px_rgba(218,185,255,0.1)]' : 'text-on-surface-variant hover:text-on-surface hover:bg-white/5'}`}
      >
         <span className={`material-symbols-outlined ${active ? 'text-primary' : 'text-on-surface-variant'}`}>{icon}</span>
         <span className="font-bold">{label}</span>
         {active && <div className="ml-auto w-1 h-1 rounded-full bg-primary shadow-[0_0_8px_#dab9ff]"></div>}
      </button>
   );
}

function StatCard({ label, value, icon, color, trend }: any) {
   return (
      <div className="p-8 rounded-[2.5rem] bg-surface-container-low border border-outline-variant/20 relative overflow-hidden group">
         <span className={`material-symbols-outlined absolute top-[-10px] right-[-10px] text-8xl opacity-5 ${color === 'primary' ? 'text-primary' : 'text-secondary'}`}>{icon}</span>
         <div className="relative z-10 space-y-6">
            <div className="flex justify-between items-center">
               <span className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">{label}</span>
               <span className={`text-[10px] font-bold ${trend?.startsWith('+') ? 'text-[#46F5E0]' : 'text-white'}`}>{trend}</span>
            </div>
            <div className="text-3xl font-headline font-black tracking-tighter text-on-surface">{value}</div>
         </div>
      </div>
   );
}
