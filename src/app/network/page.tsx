import { Navbar } from "@/components/navbar";
import { FadeIn, Card } from "@/components/ui-elements";
import { Radio, Shield, Zap, Target, ArrowRight, Share2, Scan, Activity, RefreshCw, Mail, Smartphone } from "lucide-react";
import Link from "next/link";

export default function NetworkPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-24">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 pb-24">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex flex-col items-center justify-center text-center overflow-hidden py-20">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/10 blur-[120px] rounded-full opacity-30" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl aspect-video opacity-20 grayscale brightness-150">
              <svg viewBox="0 0 1000 500" className="w-full h-full stroke-gold/30 fill-none stroke-[0.5]">
                <path d="M100,250 Q250,100 500,100 T900,250 T500,400 T100,250" />
                <path d="M150,250 Q250,150 500,150 T850,250 T500,350 T150,250" />
                <path d="M200,250 Q300,200 500,200 T800,250 T500,300 T200,250" />
                <line x1="100" y1="250" x2="900" y2="250" />
                <line x1="500" y1="100" x2="500" y2="400" />
              </svg>
            </div>
          </div>

          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/20 bg-gold/5 text-[9px] uppercase tracking-widest text-gold mb-8 font-bold">
              <div className="w-1 h-1 rounded-full bg-gold" />
              Protocol 4.2.0 Active
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight uppercase mb-6 leading-[0.9]">
              Digital Twin for the<br />
              <span className="text-gold italic">Modern Fleet.</span>
            </h1>
            <p className="text-muted-foreground text-xs md:text-sm max-w-lg mx-auto mb-10 leading-relaxed uppercase tracking-wide">
              Secure your automotive assets with blockchain-backed telemetry and real-time intelligence protocols.
            </p>
          </FadeIn>

          <FadeIn delay={0.2} className="w-full max-w-md mx-auto">
            <div className="flex gap-2 p-1 bg-white/5 border border-gold/10 rounded-lg backdrop-blur-sm">
              <input 
                type="text" 
                placeholder="Enter VIN to Sync" 
                className="flex-1 bg-transparent px-4 py-2 text-[10px] uppercase tracking-widest focus:outline-none placeholder:opacity-30"
              />
              <button className="bg-primary text-gold text-[10px] font-bold uppercase tracking-widest px-6 py-2 rounded transition-transform active:scale-95 glow-sm border border-gold/20 hover:bg-forest">
                Initiate Sync
              </button>
            </div>
          </FadeIn>

          {/* Live Feeds */}
          <div className="absolute left-0 bottom-0 flex flex-col gap-4 max-w-xs text-left hidden lg:flex">
            <FadeIn direction="right" delay={0.4}>
              <div className="bg-white/[0.03] border border-gold/5 p-3 rounded-lg backdrop-blur-md">
                <div className="flex items-center gap-2 text-[8px] uppercase tracking-widest text-muted-foreground mb-1">
                  <div className="w-1 h-1 rounded-full bg-gold" />
                  Live Feed
                </div>
                <div className="text-[10px] font-medium">Toyota Camry registered in Lagos</div>
              </div>
            </FadeIn>
            <FadeIn direction="right" delay={0.5}>
              <div className="bg-white/[0.03] border border-gold/5 p-3 rounded-lg backdrop-blur-md">
                <div className="flex items-center gap-2 text-[8px] uppercase tracking-widest text-muted-foreground mb-1">
                  <div className="w-1 h-1 rounded-full bg-gold" />
                  Protocol Alpha
                </div>
                <div className="text-[10px] font-medium">Porsche 911 Telemetry active</div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* System Capabilities */}
        <section className="py-24">
          <div className="text-center mb-16">
            <h2 className="text-2xl font-bold uppercase tracking-widest mb-2 text-gold">System Capabilities</h2>
            <div className="w-12 h-0.5 bg-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Radio, title: "Real-time Syncing", desc: "Low-latency data streams connecting your vehicle's ECU directly to the Motorbook ledger.", action: "View Pipeline" },
              { icon: Shield, title: "Insurance Intelligence", desc: "Dynamic risk assessment based on telemetry data, reducing premiums through verified safety.", action: "Calculate Risk" },
              { icon: Target, title: "Recovery Network", desc: "Decentralized asset tracking and recovery protocols active across 140 jurisdictions.", action: "Status Map" }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="p-8 group hover:bg-forest/20 transition-all h-full relative overflow-hidden border-white/5 hover:border-gold/20">
                  <item.icon className="absolute -top-4 -right-4 w-24 h-24 text-white/[0.02] group-hover:text-gold/[0.03] transition-colors" />
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-gold/10 transition-colors">
                    <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-gold transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold mb-3 uppercase tracking-wide text-gold/80">{item.title}</h3>
                  <p className="text-[11px] text-muted-foreground leading-relaxed mb-6">{item.desc}</p>
                  <button className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] font-bold text-muted-foreground group-hover:text-gold transition-colors">
                    {item.action}
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </button>
                </Card>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Network Topology */}
        <section className="py-24 border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <FadeIn direction="left">
              <h2 className="text-4xl font-bold uppercase tracking-tight mb-8 leading-none text-gold">
                Network<br /><span className="text-gold italic opacity-70">Topology</span>
              </h2>
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center border border-gold/10">
                    <Zap className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-widest mb-2 text-gold/80">End-to-End Encryption</h4>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      AES-256 bit encryption for all telemetry data transmitted between node and core infrastructure.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center border border-gold/10">
                    <Share2 className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-widest mb-2 text-gold/80">Instant Validation</h4>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      Sub-second block confirmation for maintenance records and complex ownership transfers.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right">
              <Card className="aspect-video relative bg-black/40 border-gold/10 p-6 flex flex-col justify-between overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent" />
                <div className="flex justify-between items-start relative z-10">
                  <div className="px-2 py-1 bg-gold/10 rounded text-[8px] uppercase tracking-widest text-gold font-mono border border-gold/20">
                    Telemetry_Stream_01
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold font-mono text-gold">242 <span className="text-[10px] text-muted-foreground font-normal">KM/H</span></div>
                    <div className="text-[8px] uppercase tracking-widest text-muted-foreground">Velocity</div>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center py-8 relative z-10">
                  <div className="text-5xl font-bold tracking-tighter mb-1 text-gold">8.4k</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">RPM</div>
                </div>

                <div className="h-20 w-full relative z-10">
                  <svg viewBox="0 0 400 100" className="w-full h-full stroke-gold stroke-2 fill-none drop-shadow-[0_0_8px_rgba(197,160,89,0.5)]">
                    <path d="M0,80 L40,75 L80,85 L120,60 L160,70 L200,40 L240,55 L280,20 L320,45 L360,10 L400,30" />
                  </svg>
                </div>
              </Card>
            </FadeIn>
          </div>
        </section>

        {/* Auth Integration Section (Moved to Bottom) */}
        <section className="py-24 md:py-32 flex flex-col items-center border-t border-gold/10 mt-24">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 uppercase italic text-center">
              Vehicle Identity<br />
              <span className="text-gold">Authentication</span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto mb-16 text-center">
              Access your fleet cockpit via secure VIN verification or digital credentials.
            </p>
          </FadeIn>

          <FadeIn delay={0.2} className="w-full flex justify-center">
            <Card className="w-full max-w-lg p-8 md:p-12 bg-card/50 backdrop-blur-xl border-gold/10 relative overflow-visible">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-card border border-gold/20 rounded-2xl flex items-center justify-center glow-md">
                <Scan className="w-8 h-8 text-gold" />
              </div>

              <div className="mt-8 space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-1">Vehicle Identification</h3>
                  <p className="text-[10px] text-gold uppercase tracking-widest font-bold">Secure Scanning in Progress</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-muted-foreground uppercase tracking-widest block text-left ml-1">
                      Enter 17-Character VIN
                    </label>
                    <div className="relative group">
                      <input 
                        type="text" 
                        placeholder="1HD1GNM29KKXXXXXX"
                        className="w-full bg-black/40 border border-white/5 rounded-lg px-4 py-4 text-center font-mono tracking-[0.3em] focus:outline-none focus:border-gold/50 transition-colors placeholder:opacity-20"
                      />
                      <Activity className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground opacity-50 group-hover:text-gold transition-colors" />
                    </div>
                  </div>

                  <Link href="/fleet" className="block">
                    <button className="w-full bg-primary text-gold font-bold py-4 rounded-lg flex items-center justify-center gap-2 group hover:bg-forest transition-all glow-sm border border-gold/20">
                      SYNC VEHICLE
                      <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                    </button>
                  </Link>
                </div>

                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-white/5"></div>
                  <span className="flex-shrink mx-4 text-[8px] text-muted-foreground uppercase tracking-widest">Or Continue via Gateway</span>
                  <div className="flex-grow border-t border-white/5"></div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-2 bg-white/5 border border-white/5 py-3 rounded-lg text-[10px] uppercase tracking-widest hover:bg-gold/10 hover:border-gold/20 transition-colors">
                    <Mail className="w-3 h-3" />
                    Email Access
                  </button>
                  <button className="flex items-center justify-center gap-2 bg-white/5 border border-white/5 py-3 rounded-lg text-[10px] uppercase tracking-widest hover:bg-gold/10 hover:border-gold/20 transition-colors">
                    <Smartphone className="w-3 h-3" />
                    Phone ID
                  </button>
                </div>
              </div>
            </Card>
          </FadeIn>
        </section>
      </main>

      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
          <div>© 2024 MOTORBOOK OS. ENCRYPTED CONNECTION ACTIVE [TLS 1.3]</div>
          <div className="flex gap-8">
            <button className="hover:text-gold transition-colors">Network Status</button>
            <button className="hover:text-gold transition-colors">API</button>
            <button className="hover:text-gold transition-colors">Security Protocols</button>
            <button className="hover:text-gold transition-colors">Legal</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
