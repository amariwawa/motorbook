import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { FadeIn, Card } from "@/components/ui-elements";
import { BarChart3, TrendingUp, Zap, Users, ArrowUpRight, ArrowDownRight, Activity, Calendar } from "lucide-react";

export default function AnalyticsPage() {
  const metrics = [
    { label: "Fleet Utilization", value: "92.4%", change: "+5.2%", icon: Activity, trend: "up" },
    { label: "Energy Efficiency", value: "84.1%", change: "-2.1%", icon: Zap, trend: "down" },
    { label: "User Engagement", value: "12.8k", change: "+14.3%", icon: Users, trend: "up" },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto pt-24 px-8 pb-12">
          <FadeIn>
            <div className="flex justify-between items-end mb-10">
              <div>
                <h1 className="text-3xl font-bold uppercase tracking-tight mb-2 text-gold">Fleet Analytics</h1>
                <p className="text-xs text-muted-foreground uppercase tracking-widest max-w-2xl">
                  Deep intelligence and performance modeling for global mobility operations.
                </p>
              </div>
              <div className="flex gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-gold/20 rounded text-[10px] uppercase tracking-widest text-gold hover:bg-gold/10 transition-colors">
                  <Calendar className="w-3.5 h-3.5" />
                  Last 30 Days
                </button>
              </div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {metrics.map((m, i) => (
              <FadeIn key={m.label} delay={i * 0.1}>
                <Card className="p-8 border-gold/10 relative overflow-hidden group">
                  <m.icon className="absolute -bottom-2 -right-2 w-20 h-20 text-gold/5 group-hover:text-gold/10 transition-all" />
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{m.label}</span>
                    <div className={`flex items-center gap-1 text-[10px] font-bold ${m.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                      {m.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {m.change}
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-gold relative z-10">{m.value}</div>
                </Card>
              </FadeIn>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            {/* Performance Chart Placeholder */}
            <div className="xl:col-span-8">
              <FadeIn delay={0.3}>
                <Card className="p-8 border-gold/10 h-[450px] flex flex-col">
                  <div className="flex justify-between items-center mb-10">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-gold">Performance Trajectory</h2>
                    <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 w-full bg-black/40 rounded-xl border border-gold/5 p-6 flex items-end justify-between gap-4">
                    {[40, 65, 45, 90, 55, 75, 85, 40, 95, 60, 80, 70].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                        <div className="w-full bg-gold/20 rounded-sm group-hover:bg-gold transition-all relative" style={{ height: `${h}%` }}>
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gold text-matte-black text-[8px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                            {h}%
                          </div>
                        </div>
                        <span className="text-[8px] text-muted-foreground uppercase font-bold">{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </FadeIn>
            </div>

            {/* Side Intelligence */}
            <div className="xl:col-span-4 space-y-8">
              <FadeIn delay={0.4}>
                <Card className="p-8 border-gold/10">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gold mb-8">Data Points Distributed</h3>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-[9px] font-bold uppercase">
                        <span>Lagos Network</span>
                        <span className="text-gold">42%</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gold" style={{ width: '42%' }} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[9px] font-bold uppercase">
                        <span>EMEA Operations</span>
                        <span className="text-gold">35%</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gold/60" style={{ width: '35%' }} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[9px] font-bold uppercase">
                        <span>APAC Hub</span>
                        <span className="text-gold">23%</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gold/30" style={{ width: '23%' }} />
                      </div>
                    </div>
                  </div>
                  <button className="w-full mt-10 py-3 bg-gold/5 border border-gold/20 rounded-lg text-[10px] uppercase tracking-widest font-bold text-gold hover:bg-gold/10 transition-colors">
                    Export Dataset
                  </button>
                </Card>
              </FadeIn>

              <FadeIn delay={0.5}>
                <Card className="p-8 border-gold/10 bg-forest/5">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest">Predictive Insight</h4>
                      <p className="text-[8px] text-muted-foreground uppercase tracking-widest">Efficiency forecast: +8.2%</p>
                    </div>
                  </div>
                  <p className="text-[9px] text-muted-foreground uppercase leading-relaxed">
                    AI-driven modeling suggests maintenance optimization could improve overall fleet health by next quarter.
                  </p>
                </Card>
              </FadeIn>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
