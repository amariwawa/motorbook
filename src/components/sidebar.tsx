"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Car, 
  BarChart3, 
  ShieldCheck, 
  Wrench,
  HelpCircle,
  FileText,
  LogOut,
  Scan
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { label: "Fleet", icon: Car, href: "/fleet" },
    { label: "Analytics", icon: BarChart3, href: "/analytics" },
    { label: "Security", icon: ShieldCheck, href: "/security" },
    { label: "Maintenance", icon: Wrench, href: "/maintenance" },
  ];

  const bottomItems = [
    { label: "Support", icon: HelpCircle, href: "/support" },
    { label: "System Logs", icon: FileText, href: "/logs" },
  ];

  return (
    <aside className="w-64 border-r border-gold/10 flex flex-col h-full bg-card/20 backdrop-blur-sm">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 rounded bg-gold/10 flex items-center justify-center border border-gold/20">
            <Scan className="w-4 h-4 text-gold" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest leading-none mb-1 text-gold">System Core</div>
            <div className="text-[8px] text-muted-foreground uppercase tracking-widest">v4.2.0-stable</div>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-4 py-3 rounded-lg text-[10px] uppercase tracking-widest transition-all group",
                pathname === item.href 
                  ? "bg-gold/10 text-gold border border-gold/20" 
                  : "text-muted-foreground hover:bg-gold/5 hover:text-gold"
              )}
            >
              <item.icon className={cn(
                "w-4 h-4 transition-colors",
                pathname === item.href ? "text-gold" : "text-muted-foreground group-hover:text-gold"
              )} />
              {item.label}
              {pathname === item.href && (
                <div className="ml-auto w-1 h-1 rounded-full bg-gold glow-sm" />
              )}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-8 space-y-8">
        <button className="w-full bg-gold/10 border border-gold/20 text-gold py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-gold/20 transition-all flex items-center justify-center gap-2 group">
          Initiate Scan
        </button>

        <div className="space-y-2">
          {bottomItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-4 px-4 py-2 text-[10px] uppercase tracking-widest text-muted-foreground hover:text-white transition-colors group"
            >
              <item.icon className="w-4 h-4 group-hover:text-primary transition-colors" />
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
