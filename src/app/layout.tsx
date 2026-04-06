import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], weight: ["200", "400", "700", "800"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "Eventra | Access the Future",
  description: "High-end event service marketplace connecting users with premium vendors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link 
          rel="stylesheet" 
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" 
        />
      </head>
      <body className={`${inter.variable} ${manrope.variable} font-body bg-surface-container-lowest text-on-surface antialiased selection:bg-primary/30`}>
        <AuthProvider>
          {/* Deep Space Background Elements */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            <div className="noise-overlay absolute inset-0"></div>
            <div className="orb w-[500px] h-[500px] bg-primary top-[-10%] left-[-5%] overflow-hidden"></div>
            <div className="orb w-[600px] h-[600px] bg-secondary bottom-[-10%] right-[-5%] overflow-hidden"></div>
            <div className="orb w-[300px] h-[300px] bg-tertiary top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10"></div>
            <div className="grid-lines fixed inset-0 z-[-1] transform scale-[2] rotate-x-60 opacity-20"></div>
          </div>

          <div className="relative z-10">
            <Navbar />
            <main className="min-h-screen pt-20">
              {children}
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
