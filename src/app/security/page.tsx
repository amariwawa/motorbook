import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { FadeIn, Card } from "@/components/ui-elements";
import { ShieldCheck, Lock, Eye, Key, AlertTriangle, Fingerprint, Cpu, Globe } from "lucide-react";

export default function SecurityPage() {
  const protocols = [
    { name: "AES-256 Encryption", status: "Active", level: "Military Grade", icon: Lock },
    { name: "Biometric Auth", status: "Operational", level: "L3 Verified", icon: Fingerprint },
    { name: "Real-time Firewall", status: "Active", level: "99.9% Protection", icon: ShieldCheck },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto pt-24 px-8 pb-12">
          <FadeIn>
            <div className="mb-10">
              <h1 className="text-3xl font-bold uppercase tracking-tight mb-2 text-gold">Security Protocols</h1>
              <p className="text-xs text-muted-foreground uppercase tracking-widest max-w-2xl">
                Advanced threat detection and multi-layer encryption protecting your global fleet.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            {/* Security Status Grid */}
            <div className="xl:col-span-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {protocols.map((p, i) => (
                  <FadeIn key={p.name} delay={i * 0.1}>
                    <Card className="p-6 border-gold/10 hover:border-gold/30 transition-all group">
                      <p.icon className="w-8 h-8 text-gold mb-4 opacity-50 group-hover:opacity-100 transition-all" />
                      <h3 className="text-[10px] font-bold uppercase tracking-widest mb-1">{p.name}</h3>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] text-green-500 font-bold uppercase">{p.status}</span>
                        <span className="text-[8px] text-muted-foreground uppercase">{p.level}</span>
                      </div>
                    </Card>
                  </FadeIn>
                ))}
              </div>

              <FadeIn delay={0.3}>
                <Card className="p-8 bg-forest/5 border-gold/10">
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-lg font-bold uppercase tracking-widest text-gold">Threat Intelligence Map</h2>
                    <div className="flex items-center gap-2 px-3 py-1 bg-gold/10 border border-gold/20 rounded text-[8px] uppercase tracking-widest text-gold font-bold">
                      <Globe className="w-3 h-3" />
                      Global Coverage
                    </div>
                  </div>
                  <div className="aspect-video relative bg-black/40 rounded-xl border border-gold/5 overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 opacity-20 grayscale">
                      <svg viewBox="0 0 800 400" className="w-full h-full stroke-gold fill-none">
                        <path d="M100,150 Q200,100 400,200 T700,150" className="stroke-[0.5] opacity-30" />
                        <path d="M150,250 Q300,300 500,150 T750,200" className="stroke-[0.5] opacity-30" />
                        <circle cx="200" cy="180" r="2" className="fill-gold animate-pulse" />
                        <circle cx="450" cy="220" r="2" className="fill-gold animate-pulse" />
                        <circle cx="600" cy="140" r="2" className="fill-gold animate-pulse" />
                      </svg>
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-gold/40 font-bold">Encrypted Visualization Active</div>
                  </div>
                </Card>
              </FadeIn>
            </div>

            {/* Access Controls */}
            <div className="xl:col-span-4 space-y-8">
              <FadeIn delay={0.4}>
                <Card className="p-8 border-gold/10">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-6">Access Log</h3>
                  <div className="space-y-4">
                    {[
                      { user: "Terminal_04", action: "System Entry", time: "2m ago", status: "Verified" },
                      { user: "Admin_Main", action: "Protocol Update", time: "15m ago", status: "Verified" },
                      { user: "Unkn_IP_82", action: "Auth Request", time: "1h ago", status: "Blocked" },
                    ].map((log, i) => (
                      <div key={i} className="flex justify-between items-center p-3 rounded bg-white/[0.02] border border-white/5">
                        <div>
                          <div className="text-[10px] font-bold">{log.user}</div>
                          <div className="text-[8px] text-muted-foreground uppercase">{log.action}</div>
                        </div>
                        <div className="text-right">
                          <div className={`text-[8px] font-bold uppercase ${log.status === 'Blocked' ? 'text-red-500' : 'text-green-500'}`}>{log.status}</div>
                          <div className="text-[8px] text-muted-foreground">{log.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-6 py-3 border border-gold/20 rounded-lg text-[10px] uppercase tracking-widest font-bold text-gold hover:bg-gold/10 transition-colors">
                    View All Logs
                  </button>
                </Card>
              </FadeIn>

              <FadeIn delay={0.5}>
                <Card className="p-8 border-gold/10 bg-gold/5">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest">Security Audit</h4>
                      <p className="text-[8px] text-muted-foreground uppercase tracking-widest">Next scan in 4h 12m</p>
                    </div>
                  </div>
                  <div className="p-4 bg-black/40 rounded-lg border border-gold/10 mb-4">
                    <div className="flex justify-between text-[10px] font-bold mb-2">
                      <span>Integrity Score</span>
                      <span className="text-gold">98.4%</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full">
                      <div className="h-full bg-gold" style={{ width: '98%' }} />
                    </div>
                  </div>
                  <button className="w-full py-3 bg-gold text-matte-black rounded-lg text-[10px] uppercase tracking-widest font-bold hover:opacity-90 transition-all">
                    Run Manual Audit
                  </button>
                </Card>
              </FadeIn>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
