"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Bell, User, Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Network", href: "/network" },
    { label: "Telemetry", href: "/telemetry" },
    { label: "Garage", href: "/fleet" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-gold/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tighter flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-gold/10 flex items-center justify-center border border-gold/20">
            <Shield className="w-3.5 h-3.5 text-gold" />
          </div>
          <span className="text-gold">MOTORBOOK</span> <span className="opacity-40 font-normal">OS</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-[10px] uppercase tracking-widest transition-all relative py-1",
                pathname === item.href 
                  ? "text-gold font-bold" 
                  : "text-muted-foreground hover:text-gold"
              )}
            >
              {item.label}
              {pathname === item.href && (
                <div className="absolute -bottom-1 left-0 right-0 h-px bg-gold shadow-[0_0_8px_rgba(197,160,89,0.8)]" />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gold/10 rounded-lg transition-colors relative">
            <Settings2 className="w-4 h-4 text-muted-foreground hover:text-gold" />
          </button>
          <button className="p-2 hover:bg-gold/10 rounded-lg transition-colors relative">
            <Bell className="w-4 h-4 text-muted-foreground hover:text-gold" />
            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-gold rounded-full" />
          </button>
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/10 ml-2">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
              alt="Avatar" 
              className="w-full h-full object-cover grayscale"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
