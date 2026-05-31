import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { FadeIn, Card } from "@/components/ui-elements";
import { Wrench, Settings, Clock, CheckCircle2, AlertCircle, History, Hammer, Droplets, Gauge, Cpu } from "lucide-react";

export default function MaintenancePage() {
  const tasks = [
    { title: "Oil Filtration System", status: "Critical", vehicle: "Aetheris GT", icon: Droplets, color: "text-red-500" },
    { title: "Brake Calibration", status: "Scheduled", vehicle: "Vanguard SE", icon: Gauge, color: "text-gold" },
    { title: "ECU Firmware Update", status: "Pending", vehicle: "Nomad X", icon: Settings, color: "text-gold" },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto pt-24 px-8 pb-12">
          <FadeIn>
            <div className="mb-10">
              <h1 className="text-3xl font-bold uppercase tracking-tight mb-2 text-gold">Maintenance Hub</h1>
              <p className="text-xs text-muted-foreground uppercase tracking-widest max-w-2xl">
                Coordinate service schedules, firmware deployments, and hardware diagnostics for your fleet.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            {/* Active Service Requests */}
            <div className="xl:col-span-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FadeIn delay={0.1}>
                  <Card className="p-8 border-gold/10 bg-forest/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4">
                      <Clock className="w-12 h-12 text-gold/10 group-hover:text-gold/20 transition-all" />
                    </div>
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-gold mb-6">Service Overview</h3>
                    <div className="flex items-baseline gap-4 mb-2">
                      <span className="text-4xl font-bold">12</span>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Active Tickets</span>
                    </div>
                    <div className="flex gap-4">
                      <div className="text-[8px] text-red-500 uppercase font-bold tracking-widest">3 Critical</div>
                      <div className="text-[8px] text-gold uppercase font-bold tracking-widest">9 Scheduled</div>
                    </div>
                  </Card>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <Card className="p-8 border-gold/10 hover:border-gold/30 transition-all">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-gold mb-6">Parts Inventory</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase">
                        <span>Optimal Supply</span>
                        <span className="text-gold">84%</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gold" style={{ width: '84%' }} />
                      </div>
                    </div>
                    <button className="w-full mt-6 py-2 border border-gold/20 rounded text-[8px] uppercase tracking-widest font-bold hover:bg-gold/10">Order Logistics</button>
                  </Card>
                </FadeIn>
              </div>

              <FadeIn delay={0.3}>
                <Card className="p-8 border-gold/10">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-gold mb-8">Active Service Pipeline</h2>
                  <div className="space-y-4">
                    {tasks.map((task, i) => (
                      <div key={i} className="flex items-center justify-between p-5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-gold/20 transition-all group">
                        <div className="flex items-center gap-6">
                          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                            <task.icon className={`w-6 h-6 ${task.color}`} />
                          </div>
                          <div>
                            <div className="text-sm font-bold uppercase tracking-wide group-hover:text-gold transition-colors">{task.title}</div>
                            <div className="text-[9px] text-muted-foreground uppercase tracking-widest mt-1">{task.vehicle}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-[10px] font-bold uppercase ${task.color}`}>{task.status}</div>
                          <button className="text-[8px] text-muted-foreground hover:text-gold uppercase tracking-widest mt-2 underline">Assign Unit</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </FadeIn>
            </div>

            {/* Maintenance Side Stats */}
            <div className="xl:col-span-4 space-y-8">
              <FadeIn delay={0.4}>
                <Card className="p-8 border-gold/10">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gold/80">Diagnostic Tools</h3>
                    <Hammer className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="space-y-4">
                    <button className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-lg hover:border-gold/30 transition-all group">
                      <div className="flex items-center gap-3">
                        <Cpu className="w-4 h-4 text-gold/50 group-hover:text-gold" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">ECU Scanner</span>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    </button>
                    <button className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-lg hover:border-gold/30 transition-all group">
                      <div className="flex items-center gap-3">
                        <History className="w-4 h-4 text-gold/50 group-hover:text-gold" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Fault History</span>
                      </div>
                      <AlertCircle className="w-4 h-4 text-gold/30" />
                    </button>
                  </div>
                </Card>
              </FadeIn>

              <FadeIn delay={0.5}>
                <Card className="p-8 border-gold/10 bg-gold/5">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gold mb-6">Service Health</h3>
                  <div className="flex flex-col items-center py-6">
                    <div className="relative w-32 h-32 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="64" cy="64" r="58" className="stroke-white/5 fill-none stroke-[8]" />
                        <circle cx="64" cy="64" r="58" className="stroke-gold fill-none stroke-[8]" strokeDasharray="364" strokeDashoffset="40" />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold">89%</span>
                        <span className="text-[8px] text-muted-foreground uppercase font-bold">Reliability</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[9px] text-muted-foreground text-center uppercase leading-relaxed">System-wide vehicle uptime exceeds global fleet benchmarks.</p>
                </Card>
              </FadeIn>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
