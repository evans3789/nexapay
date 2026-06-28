import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import RevenueChart from '../components/RevenueChart';
import { CurrencyDonut, SpendingBreakdown } from '../components/Charts';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';

function Reveal({ children, delay = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}

const radarData = [
  { subject: 'Revenue', A: 92 }, { subject: 'Growth', A: 78 },
  { subject: 'Retention', A: 86 }, { subject: 'Efficiency', A: 71 },
  { subject: 'Satisfaction', A: 94 }, { subject: 'Innovation', A: 68 },
];

const weeklyFlow = [
  { day: 'Mon', inflow: 14200, outflow: 8400 },
  { day: 'Tue', inflow: 9800,  outflow: 6200 },
  { day: 'Wed', inflow: 18500, outflow: 11000 },
  { day: 'Thu', inflow: 12300, outflow: 7800 },
  { day: 'Fri', inflow: 22100, outflow: 14500 },
  { day: 'Sat', inflow: 8200,  outflow: 3100 },
  { day: 'Sun', inflow: 5400,  outflow: 2200 },
];

function CashFlowChart() {
  return (
    <div className="card" style={{ padding: '22px 20px' }}>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 4 }}>Weekly Cash Flow</div>
      <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '1px', marginBottom: 20 }}>INFLOW VS OUTFLOW</div>
      <div style={{ height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeklyFlow} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="inGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#34D399" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#34D399" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="outGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#F472B6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#F472B6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.07)" vertical={false} />
            <XAxis dataKey="day" tick={{ fontFamily: 'JetBrains Mono', fontSize: 10, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontFamily: 'JetBrains Mono', fontSize: 9, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', borderRadius: 8, fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: 'var(--text-primary)' }} />
            <Area type="monotone" dataKey="inflow"  name="Inflow"  stroke="#34D399" strokeWidth={2} fill="url(#inGrad)"  dot={false} />
            <Area type="monotone" dataKey="outflow" name="Outflow" stroke="#F472B6" strokeWidth={2} fill="url(#outGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function PerformanceRadar() {
  return (
    <div className="card" style={{ padding: '22px 20px' }}>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 4 }}>Performance Score</div>
      <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '1px', marginBottom: 8 }}>BUSINESS HEALTH</div>
      <div style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid stroke="rgba(139,92,246,0.12)" />
            <PolarAngleAxis dataKey="subject" tick={{ fontFamily: 'JetBrains Mono', fontSize: 10, fill: 'var(--text-muted)' }} />
            <Radar name="Score" dataKey="A" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.18} strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginTop: 4 }}>
        {radarData.map(d => (
          <div key={d.subject} style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: '1rem', color: d.A >= 85 ? '#34D399' : d.A >= 70 ? '#FBBF24' : '#F87171' }}>{d.A}</div>
            <div style={{ fontFamily: 'Inter', fontSize: '0.65rem', color: 'var(--text-muted)' }}>{d.subject}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MetricRow({ label, value, change }) {
  const up = change >= 0;
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 0', borderBottom: '1px solid var(--border-subtle)' }}>
      <span style={{ fontFamily: 'Inter', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{label}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>{value}</span>
        <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', fontWeight: 700, color: up ? '#34D399' : '#F87171', background: up ? 'rgba(52,211,153,0.1)' : 'rgba(248,113,113,0.1)', padding: '2px 7px', borderRadius: 5 }}>
          {up ? '▲' : '▼'} {Math.abs(change)}%
        </span>
      </div>
    </div>
  );
}

export default function Analytics() {
  return (
    <div className="page-content">
      <Reveal>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: 'clamp(1.4rem,2.5vw,1.9rem)', color: 'var(--text-primary)', marginBottom: 4 }}>Analytics</h1>
          <p style={{ fontFamily: 'Inter', fontSize: '0.88rem', color: 'var(--text-muted)' }}>Deep insights into your financial performance.</p>
        </div>
      </Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <Reveal delay={0.05}><CashFlowChart /></Reveal>
        <Reveal delay={0.1}><PerformanceRadar /></Reveal>
      </div>
      <Reveal delay={0.15}><div style={{ marginBottom: 16 }}><RevenueChart /></div></Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 16 }}>
        <Reveal delay={0.2}>
          <div className="card" style={{ padding: '22px 20px' }}>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 20 }}>Key Metrics</div>
            <MetricRow label="Avg Transaction Value" value="$4,821"  change={12.4} />
            <MetricRow label="Payment Success Rate"  value="99.7%"  change={0.3}  />
            <MetricRow label="Chargeback Rate"       value="0.04%"  change={-0.8} />
            <MetricRow label="Processing Time"       value="1.2s"   change={-5.2} />
            <MetricRow label="API Uptime"            value="99.97%" change={0.01} />
          </div>
        </Reveal>
        <Reveal delay={0.22}><CurrencyDonut /></Reveal>
        <Reveal delay={0.24}><SpendingBreakdown /></Reveal>
      </div>
    </div>
  );
}
