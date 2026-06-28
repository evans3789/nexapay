import { motion } from 'framer-motion';
import StatCard from '../components/StatCard';
import RevenueChart from '../components/RevenueChart';
import WalletCards from '../components/WalletCards';
import TransactionList from '../components/TransactionList';
import { CurrencyDonut, SpendingBreakdown } from '../components/Charts';
import { kpis } from '../data/mockData';

function QuickActions() {
  const actions = [
    { icon: '↑', label: 'Send Money',  color: '#8B5CF6', bg: 'rgba(139,92,246,0.1)' },
    { icon: '↓', label: 'Receive',     color: '#34D399', bg: 'rgba(52,211,153,0.1)' },
    { icon: '↔', label: 'Exchange',    color: '#22D3EE', bg: 'rgba(34,211,238,0.1)' },
    { icon: '⊕', label: 'Top Up',      color: '#F472B6', bg: 'rgba(244,114,182,0.1)' },
    { icon: '⊞', label: 'Pay Bill',    color: '#FBBF24', bg: 'rgba(251,191,36,0.1)' },
    { icon: '◈', label: 'Analytics',   color: '#A78BFA', bg: 'rgba(167,139,250,0.1)' },
  ];
  return (
    <div className="card" style={{ padding: '22px 20px' }}>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 18 }}>Quick Actions</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
        {actions.map((a, i) => (
          <motion.button key={a.label}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.07, duration: 0.4, ease: [0.34, 1.4, 0.64, 1] }}
            whileHover={{ y: -4, boxShadow: `0 8px 24px ${a.color}30` }}
            whileTap={{ scale: 0.93 }}
            style={{ padding: '14px 8px', borderRadius: 12, background: a.bg, border: `1px solid ${a.color}25`, cursor: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: `${a.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', color: a.color, fontWeight: 700, fontFamily: 'Space Grotesk' }}>{a.icon}</div>
            <span style={{ fontFamily: 'Space Grotesk', fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-secondary)', textAlign: 'center', lineHeight: 1.2 }}>{a.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function ActiveGoals() {
  const goals = [
    { label: 'Emergency Fund',  current: 8500,  target: 10000, color: '#34D399' },
    { label: 'Equipment',       current: 3200,  target: 8000,  color: '#8B5CF6' },
    { label: 'Marketing Budget',current: 5800,  target: 6000,  color: '#F472B6' },
  ];
  return (
    <div className="card" style={{ padding: '22px 20px' }}>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 18 }}>Savings Goals</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {goals.map((g, i) => {
          const pct = Math.round((g.current / g.target) * 100);
          return (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                <span style={{ fontFamily: 'Inter', fontWeight: 500, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{g.label}</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', fontWeight: 700, color: g.color }}>{pct}%</span>
              </div>
              <div style={{ height: 6, background: 'var(--bg-elevated)', borderRadius: 3, overflow: 'hidden' }}>
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.15, ease: [0.4, 0, 0.2, 1] }}
                  style={{ height: '100%', borderRadius: 3, background: `linear-gradient(90deg, ${g.color}99, ${g.color})`, boxShadow: `0 0 8px ${g.color}60` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'var(--text-muted)' }}>${g.current.toLocaleString()}</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'var(--text-faint)' }}>of ${g.target.toLocaleString()}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="page-content">
      {/* Page header */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: 'clamp(1.4rem,2.5vw,1.9rem)', color: 'var(--text-primary)', marginBottom: 4 }}>
              Good morning, James 👋
            </h1>
            <p style={{ fontFamily: 'Inter', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Here's what's happening with your finances today.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost" style={{ fontSize: '0.82rem' }}>
              <span>↓</span> Export Report
            </button>
            <button className="btn btn-purple" style={{ fontSize: '0.82rem' }}>
              <span>+</span> New Transaction
            </button>
          </div>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 20 }}>
        {kpis.map((k, i) => (
          <StatCard key={k.label} {...k} delay={i * 0.08} />
        ))}
      </div>

      {/* Row 2: Revenue chart + Wallet */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 16, marginBottom: 16 }}>
        <RevenueChart />
        <WalletCards />
      </div>

      {/* Row 3: Transactions + Currency + Spending */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px 260px', gap: 16, marginBottom: 16 }}>
        <TransactionList limit={5} />
        <CurrencyDonut />
        <SpendingBreakdown />
      </div>

      {/* Row 4: Quick actions + Goals */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <QuickActions />
        <ActiveGoals />
      </div>
    </div>
  );
}
