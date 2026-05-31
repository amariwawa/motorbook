import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { FadeIn, Card } from "@/components/ui-elements";
import { AlertTriangle, Activity, Battery, Droplets, Gauge, ShoppingBag, ExternalLink, ShieldAlert, History } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        
        <main className="flex-1 overflow-y-auto pt-24 px-8 pb-12">
          {/* Critical Alert */}
          <FadeIn>
            <div className="mb-10 p-4 rounded-xl border border-orange-500/20 bg-orange-500/5 flex items-center justify-between group overflow-hidden relative">
              <div className="absolute inset-0 bg-orange-500/5 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-0.5">Critical Alert: Core Systems</h4>
                  <p className="text-[10px] text-orange-500/70 uppercase tracking-widest font-medium">Insurance expires in 7 days. Fleet compliance at risk.</p>
                </div>
              </div>
              <button className="px-6 py-2 border border-orange-500/30 text-orange-500 text-[9px] uppercase tracking-[0.2em] font-bold rounded hover:bg-orange-500 hover:text-white transition-all relative z-10">
                Renew Now
              </button>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            {/* Main Diagnostics Section */}
            <div className="xl:col-span-8 space-y-8">
              <FadeIn delay={0.1}>
                <Card className="p-8 bg-white/[0.02] border-gold/10">
                  <div className="flex justify-between items-center mb-10">
                    <div>
                      <h2 className="text-2xl font-bold uppercase tracking-tight mb-1 text-gold">Vehicle Diagnostics</h2>
                      <div className="text-[9px] text-muted-foreground uppercase tracking-widest font-mono">Model: MB-GTX 2024</div>
                    </div>
                    <div className="flex gap-2">
                      <div className="px-2 py-1 bg-gold/10 border border-gold/20 rounded text-[8px] uppercase tracking-widest text-gold font-bold">Real-time Link</div>
                      <div className="px-2 py-1 bg-white/5 border border-white/5 rounded text-[8px] uppercase tracking-widest text-muted-foreground">Stable Connection</div>
                    </div>
                  </div>

                  <div className="aspect-video relative rounded-2xl bg-black/40 border border-gold/10 overflow-hidden group">
                    <img 
                      src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1200" 
                      alt="Car Diagnostics" 
                      className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                    
                    {/* UI Overlay on Car */}
                    <div className="absolute top-1/4 left-1/4 p-3 bg-black/60 backdrop-blur-md border border-gold/20 rounded-lg">
                      <div className="text-[8px] uppercase tracking-widest text-muted-foreground mb-1">Brake Pads</div>
                      <div className="text-[10px] font-bold text-gold">82% <span className="text-gold/60 font-normal text-[8px]">Optimal</span></div>
                      <div className="mt-2 w-24 h-0.5 bg-white/10 rounded-full">
                        <div className="h-full bg-gold" style={{ width: '82%' }} />
                      </div>
                    </div>

                    <div className="absolute bottom-1/4 right-1/4 p-3 bg-black/60 backdrop-blur-md border border-gold/20 rounded-lg text-right">
                      <div className="text-[8px] uppercase tracking-widest text-muted-foreground mb-1">Tyre Temp</div>
                      <div className="text-[10px] font-bold text-gold">42°C <span className="text-gold/60 font-normal text-[8px]">Nominal</span></div>
                    </div>
                  </div>
                </Card>
              </FadeIn>

              <FadeIn delay={0.2}>
                <Card className="p-8 border-gold/10">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gold/80">Fleet Performance Logs</h3>
                    <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="space-y-4">
                    {[
                      { icon: Activity, label: "Urban Navigation Active", status: "84%", sub: "Synced 2 mins ago", sub2: "Efficiency", color: "text-gold" },
                      { icon: ShieldAlert, label: "System Firewall Scan", status: "Secure", sub: "Completed 12:45 PM", sub2: "0 Threats", color: "text-green-500" },
                      { icon: Gauge, label: "Peak Acceleration Record", status: "1.2 G", sub: "Auto-save Log", sub2: "Force", color: "text-gold" }
                    ].map((log, i) => (
                      <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-white/[0.02] border border-white/5 hover:bg-forest/20 hover:border-gold/20 transition-colors group">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                            <log.icon className="w-5 h-5 text-muted-foreground group-hover:text-gold transition-colors" />
                          </div>
                          <div>
                            <div className="text-[10px] font-bold uppercase tracking-wide group-hover:text-gold transition-colors">{log.label}</div>
                            <div className="text-[8px] text-muted-foreground uppercase tracking-widest mt-0.5">{log.sub}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={cn("text-[11px] font-bold uppercase", log.color)}>{log.status}</div>
                          <div className="text-[8px] text-muted-foreground uppercase tracking-widest mt-0.5">{log.sub2}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </FadeIn>
            </div>

            {/* Side Stats Section */}
            <div className="xl:col-span-4 space-y-8">
              <FadeIn delay={0.3}>
                <Card className="p-8 space-y-10 border-gold/10">
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <div className="flex items-center gap-2">
                        <Battery className="w-4 h-4 text-gold" />
                        <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Battery Health</span>
                      </div>
                      <div className="text-3xl font-bold text-gold">94 <span className="text-sm font-normal text-muted-foreground">%</span></div>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-gold glow-sm" style={{ width: '94%' }} />
                    </div>
                    <div className="flex justify-between text-[8px] uppercase tracking-widest text-muted-foreground">
                      <span>Optimal Range</span>
                      <span className="text-gold/80">420 Miles Left</span>
                    </div>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-white/5">
                    <div className="flex justify-between items-end">
                      <div className="flex items-center gap-2">
                        <Droplets className="w-4 h-4 text-orange-500" />
                        <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Lubrication</span>
                      </div>
                      <div className="text-3xl font-bold text-orange-500">68 <span className="text-sm font-normal text-muted-foreground">%</span></div>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500/50" style={{ width: '68%' }} />
                    </div>
                    <div className="flex justify-between text-[8px] uppercase tracking-widest text-muted-foreground">
                      <span className="text-orange-500/80">• Service Due: 1,200 KM</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <div className="flex items-center gap-2 mb-6">
                      <Gauge className="w-4 h-4 text-gold" />
                      <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Tyre Pressure</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5 hover:border-gold/20 transition-colors">
                        <div className="text-[8px] uppercase tracking-widest text-muted-foreground mb-1">Front L/R</div>
                        <div className="text-sm font-bold text-gold/90">32 / 31 <span className="text-[9px] text-muted-foreground">PSI</span></div>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5 hover:border-gold/20 transition-colors">
                        <div className="text-[8px] uppercase tracking-widest text-muted-foreground mb-1">Rear L/R</div>
                        <div className="text-sm font-bold text-gold/90">34 / 34 <span className="text-[9px] text-muted-foreground">PSI</span></div>
                      </div>
                    </div>
                  </div>
                </Card>
              </FadeIn>

              <FadeIn delay={0.4}>
                <Card className="p-8 border-gold/10 hover:border-gold/20 transition-all">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gold/80">Marketplace</h3>
                    <ShoppingBag className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="relative aspect-video rounded-xl overflow-hidden mb-6 group cursor-pointer border border-white/5 hover:border-gold/30">
                    <img 
                      src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600" 
                      alt="Marketplace Item" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors" />
                    <div className="absolute inset-0 p-4 flex flex-col justify-end">
                      <div className="text-[8px] uppercase tracking-widest text-gold font-bold mb-1">New Arrival</div>
                      <div className="text-xs font-bold uppercase tracking-wide text-white">V-Core Performance Module</div>
                    </div>
                  </div>
                  <button className="w-full py-3 bg-gold/5 border border-gold/20 rounded-lg text-[10px] uppercase tracking-widest font-bold text-gold hover:bg-gold/10 transition-colors">
                    View Store
                  </button>
                </Card>
              </FadeIn>
            </div>
          </div>
        </main>
        
        <footer className="border-t border-white/5 py-4 px-8 flex justify-between items-center text-[8px] uppercase tracking-[0.2em] text-muted-foreground bg-background/50 backdrop-blur-sm">
          <div>© 2024 MOTORBOOK OS. ENCRYPTED CONNECTION ACTIVE.</div>
          <div className="flex gap-6">
            <button className="hover:text-primary transition-colors">Network Status</button>
            <button className="hover:text-primary transition-colors">API</button>
            <button className="hover:text-primary transition-colors">Security</button>
            <button className="hover:text-primary transition-colors">Legal</button>
          </div>
        </footer>
      </div>
    </div>
  );
}
