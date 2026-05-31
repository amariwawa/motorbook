import { FadeIn, Card } from "@/components/ui-elements";
import { Shield, Activity, RefreshCw, Mail, Smartphone, Scan } from "lucide-react";
import Link from "next/link";

export default function AuthPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-between p-6 md:p-12 bg-[radial-gradient(circle_at_50%_50%,rgba(26,77,60,0.1),transparent_70%)]">
      {/* Header */}
      <div className="w-full max-w-7xl flex justify-between items-center mb-12">
        <h1 className="text-xl font-bold tracking-tighter text-gold">MOTORBOOK OS</h1>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-[0.2em]">
          <Shield className="w-3 h-3 text-gold" />
          Encrypted Gateway
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl text-center">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 uppercase italic">
            Vehicle Identity<br />Authentication
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto mb-12">
            Access your fleet cockpit via secure VIN verification or digital credentials.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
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
                  <div className="flex justify-between text-[8px] text-muted-foreground uppercase tracking-widest px-1">
                    <span>ISO 3779 Compliant</span>
                    <button className="hover:text-gold transition-colors cursor-pointer">Where is my VIN?</button>
                  </div>
                </div>

                <Link href="/network" className="block">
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
                <button className="flex items-center justify-center gap-2 bg-white/5 border border-white/5 py-3 rounded-lg text-[10px] uppercase tracking-widest hover:bg-white/10 transition-colors">
                  <Mail className="w-3 h-3" />
                  Email Access
                </button>
                <button className="flex items-center justify-center gap-2 bg-white/5 border border-white/5 py-3 rounded-lg text-[10px] uppercase tracking-widest hover:bg-white/10 transition-colors">
                  <Smartphone className="w-3 h-3" />
                  Phone ID
                </button>
              </div>
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.4} className="mt-8">
          <div className="inline-flex items-center gap-8 px-6 py-2 rounded-full border border-white/5 bg-white/5 text-[9px] uppercase tracking-widest text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Status: Operational
            </div>
            <div className="w-px h-3 bg-white/10" />
            <div className="flex items-center gap-2">
              <Shield className="w-3 h-3" />
              AES-256 Active
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Footer Info Cards */}
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {[
          { icon: Activity, title: "Real-time Telemetry", desc: "Live performance tracking and system health diagnostics directly from your vehicle's ECU." },
          { icon: Shield, title: "Fleet Security", desc: "Biometric integration and remote immobilization protocols for ultimate vehicle protection." },
          { icon: RefreshCw, title: "Global Sync", desc: "Seamless data migration across all MOTORBOOK instances and authorized terminals." }
        ].map((item, i) => (
          <FadeIn key={i} delay={0.6 + i * 0.1}>
            <Card className="p-6 bg-white/[0.02] hover:bg-forest/20 transition-colors group cursor-default h-full border-white/5 hover:border-gold/20">
              <item.icon className="w-6 h-6 text-gold mb-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              <h4 className="text-xs font-bold uppercase tracking-widest mb-2 text-gold/80">{item.title}</h4>
              <p className="text-[10px] text-muted-foreground leading-relaxed">{item.desc}</p>
            </Card>
          </FadeIn>
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="w-full max-w-7xl flex flex-col md:flex-row justify-between items-center mt-16 pt-8 border-t border-white/5 text-[8px] text-muted-foreground uppercase tracking-widest gap-4">
        <div>© 2024 MOTORBOOK OS. Encrypted Connection Active.</div>
        <div className="flex gap-8">
          <button className="hover:text-gold transition-colors">Security</button>
          <button className="hover:text-gold transition-colors">Network API</button>
          <button className="hover:text-gold transition-colors">Terms</button>
        </div>
      </div>
    </main>
  );
}
