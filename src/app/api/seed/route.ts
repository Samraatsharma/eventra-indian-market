import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs, deleteDoc, doc, writeBatch } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const batch = writeBatch(db);

    const vendorData = [
      {
        name: "Grand Palace Decorators",
        city: "Delhi",
        category: "Wedding",
        description: "Delhi's premier high-end floral architects specializing in royal destination weddings and celestial decor themes.",
        rating: 4.9,
        startingPrice: 150000,
        coverImage: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
        id: "delhi_grand_palace"
      },
      {
        name: "Swaad Catering Elite",
        city: "Mumbai",
        category: "Catering",
        description: "Michelin-inspired Indian coastal cuisine and global molecular gastronomy for Mumbai's elite high-rise gatherings.",
        rating: 4.8,
        startingPrice: 75000,
        coverImage: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop",
        id: "mumbai_swaad"
      },
      {
        name: "Neon Lights Events",
        city: "Bhopal",
        category: "Birthday",
        description: "High-tech birthday experiences with 3D projection mapping and futuristic themes for the next generation.",
        rating: 4.7,
        startingPrice: 45000,
        coverImage: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=2070&auto=format&fit=crop",
        id: "bhopal_neon"
      },
      {
        name: "Royal Heritage",
        city: "Indore",
        category: "Wedding",
        description: "Preserving Malwa's heritage through grand decor and traditional opulence for luxury Indore weddings.",
        rating: 4.9,
        startingPrice: 120000,
        coverImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
        id: "indore_royal"
      }
    ];

    // Seed Vendors & Services
    for (const v of vendorData) {
      const vendorRef = doc(db, "vendors", v.id);
      batch.set(vendorRef, v);

      // Services for each vendor
      const services = [
        { name: "Full Venue Styling", price: v.startingPrice, icon: "palette", vendorId: v.id, description: "Complete visual transformation of your event space." },
        { name: "Cinematic Lighting", price: 25000, icon: "lightbulb", vendorId: v.id, description: "Advanced LED and projection systems for a stellar aura." },
        { name: "Floral Synthesis", price: 50000, icon: "eco", vendorId: v.id, description: "Exotic floral arrangements curated by botanical architects." }
      ];

      services.forEach((s, idx) => {
        const srvRef = doc(db, "services", `${v.id}_s${idx}`);
        batch.set(srvRef, s);
      });
    }

    await batch.commit();

    return NextResponse.json({ message: "Celestial database seeded successfully with Indian vendors!" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
