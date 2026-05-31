import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { FadeIn, Card } from "@/components/ui-elements";
import { Upload, Plus, MoreHorizontal, Battery, Gauge, Zap, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FleetPage() {
  const vehicles = [
    { name: "Aetheris GT", sn: "#284-901-X", battery: "98%", drive: "AWD", status: "Ready", statusColor: "text-green-500", img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=400" },
    { name: "Vanguard SE", sn: "#112-554-C", battery: "100%", drive: "RWD", status: "Syncing", statusColor: "text-blue-500", img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=400" },
    { name: "Nomad X", sn: "#009-122-M", battery: "42%", drive: "4x4", status: "Service", statusColor: "text-orange-500", img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400" },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        
        <main className="flex-1 overflow-y-auto pt-24 px-8 pb-12">
          <FadeIn>
            <div className="flex justify-between items-start mb-10">
              <div>
                <h1 className="text-3xl font-bold uppercase tracking-tight mb-2 text-gold">Fleet Management</h1>
                <p className="text-xs text-muted-foreground uppercase tracking-widest max-w-2xl leading-relaxed">
                  Intelligent synchronization of high-performance mobility assets across the global network.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-gold/5 border border-gold/20 text-[9px] uppercase tracking-widest text-gold">
                  <div className="w-1 h-1 rounded-full bg-gold" />
                  3,000 Active Vehicles
                </div>
                <button className="flex items-center gap-2 px-4 py-1.5 rounded border border-gold/20 text-[9px] uppercase tracking-widest hover:bg-gold/10 transition-colors text-gold">
                  <Upload className="w-3 h-3" />
                  Upload Fleet Data
                </button>
              </div>
            </div>
          </FadeIn>

          {/* Sync Status Bar */}
          <FadeIn delay={0.1}>
            <Card className="p-6 mb-10 bg-white/[0.02] border-gold/10">
              <div className="flex items-center gap-12">
                <div className="flex-shrink-0">
                  <div className="text-[8px] text-muted-foreground uppercase tracking-widest mb-1">Sync ID</div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-gold">Batch_229_X</div>
                </div>
                <div className="flex-shrink-0">
                  <div className="text-[8px] text-muted-foreground uppercase tracking-widest mb-1">Progression</div>
                  <div className="text-xl font-bold font-mono text-gold">82%</div>
                </div>
                <div className="flex-1">
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gold shadow-[0_0_10px_rgba(197,160,89,0.5)]" style={{ width: '82%' }} />
                  </div>
                </div>
                <button className="px-6 py-2 bg-gold/10 border border-gold/20 rounded text-[9px] uppercase tracking-[0.2em] font-bold text-gold hover:bg-gold/20 transition-colors">
                  Syncing...
                </button>
              </div>
            </Card>
          </FadeIn>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            {/* Left Stats Column */}
            <div className="xl:col-span-3 space-y-8">
              <FadeIn delay={0.2}>
                <Card className="p-6 border-gold/10">
                  <div className="flex justify-between items-start mb-8">
                    <div className="text-[9px] uppercase tracking-widest text-muted-foreground">Engagement Telemetry</div>
                    <BarChart3 className="w-4 h-4 text-gold opacity-50" />
                  </div>
                  <div className="flex items-baseline gap-3 mb-8">
                    <div className="text-5xl font-bold tracking-tighter text-gold">842</div>
                    <div className="text-[10px] text-gold font-bold uppercase tracking-widest flex items-center gap-1">
                      <Zap className="w-3 h-3 fill-current" />
                      +12% <span className="text-muted-foreground font-normal">vs last 24h</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between text-[10px] uppercase tracking-widest">
                      <span className="text-muted-foreground">Conversion Rate</span>
                      <span className="font-bold text-gold">12.4%</span>
                    </div>
                    <div className="h-0.5 w-full bg-white/5 rounded-full">
                      <div className="h-full bg-white/20" style={{ width: '60%' }} />
                    </div>
                    <div className="flex justify-between text-[10px] uppercase tracking-widest pt-2">
                      <span className="text-muted-foreground">Global Reach</span>
                      <span className="font-bold text-gold">94 PTS</span>
                    </div>
                    <div className="h-0.5 w-full bg-white/5 rounded-full">
                      <div className="h-full bg-primary" style={{ width: '85%' }} />
                    </div>
                  </div>
                </Card>
              </FadeIn>

              <FadeIn delay={0.3}>
                <Card className="p-6 h-64 flex flex-col justify-between">
                  <div className="text-[9px] uppercase tracking-widest text-muted-foreground">Sales Performance</div>
                  <div className="flex-1 flex items-end justify-center py-4 gap-2">
                    {[30, 45, 25, 60, 40, 80, 50].map((h, i) => (
                      <div key={i} className="flex-1 bg-white/5 rounded-sm hover:bg-primary/50 transition-colors" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                  <div>
                    <div className="text-3xl font-bold">$12.8M</div>
                    <div className="text-[8px] uppercase tracking-widest text-muted-foreground">Q3 Total Revenue</div>
                  </div>
                </Card>
              </FadeIn>
            </div>

            {/* Vehicle Grid Column */}
            <div className="xl:col-span-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vehicles.map((car, i) => (
                <FadeIn key={car.name} delay={0.4 + i * 0.1}>
                  <Card className="group overflow-hidden border-white/5 hover:border-gold/20 transition-all">
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <img src={car.img} alt={car.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                      <div className="absolute top-4 right-4 px-2 py-1 bg-black/60 backdrop-blur-md rounded text-[8px] uppercase tracking-widest border border-gold/20 text-gold">
                        {car.status === "Ready" ? "Available" : car.status === "Syncing" ? "In Transit" : "Maintenance"}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-lg font-bold uppercase tracking-tight text-gold/90">{car.name}</h3>
                        <div className="text-lg font-bold text-gold">$345,000</div>
                      </div>
                      <div className="text-[9px] text-muted-foreground uppercase tracking-widest mb-6">{car.sn}</div>
                      
                      <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5">
                        <div>
                          <div className="text-[8px] uppercase tracking-widest text-muted-foreground mb-1">Battery</div>
                          <div className="text-[10px] font-bold text-gold/80">{car.battery}</div>
                        </div>
                        <div>
                          <div className="text-[8px] uppercase tracking-widest text-muted-foreground mb-1">Drive</div>
                          <div className="text-[10px] font-bold text-gold/80">{car.drive}</div>
                        </div>
                        <div>
                          <div className="text-[8px] uppercase tracking-widest text-muted-foreground mb-1">Status</div>
                          <div className={cn("text-[10px] font-bold uppercase", car.status === 'Ready' ? 'text-gold' : car.statusColor)}>{car.status}</div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </FadeIn>
              ))}
              
              <FadeIn delay={0.7}>
                <button className="h-full w-full rounded-xl border-2 border-dashed border-white/5 flex flex-col items-center justify-center gap-4 group hover:border-gold/20 hover:bg-forest/10 transition-all py-20">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                    <Plus className="w-6 h-6 text-muted-foreground group-hover:text-gold" />
                  </div>
                  <div className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground group-hover:text-gold font-bold">Register Asset</div>
                </button>
              </FadeIn>
            </div>
          </div>
        </main>
        
        <footer className="border-t border-white/5 py-4 px-8 flex justify-between items-center text-[8px] uppercase tracking-[0.2em] text-muted-foreground bg-background/50 backdrop-blur-sm">
          <div>© 2024 MOTORBOOK OS // SECURE PROTOCOL ACTIVE</div>
          <div className="flex gap-6">
            <button className="hover:text-primary transition-colors">Network</button>
            <button className="hover:text-primary transition-colors">Telemetry API</button>
            <button className="hover:text-primary transition-colors">Security Core</button>
            <button className="hover:text-primary transition-colors">Legal</button>
          </div>
        </footer>
      </div>
    </div>
  );
}
