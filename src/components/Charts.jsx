import { useState } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { currencyData, spendingData } from '../data/mockData';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', borderRadius: 8, padding: '8px 12px' }}>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.82rem', color: 'var(--text-primary)' }}>{payload[0].name}</div>
      <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.78rem', color: payload[0].payload.color }}>{payload[0].value}%</div>
    </div>
  );
};

export function CurrencyDonut() {
  const [active, setActive] = useState(null);
  return (
    <div className="card" style={{ padding: '22px 20px' }}>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 4 }}>Currency Split</div>
      <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '1px', marginBottom: 16 }}>PORTFOLIO BREAKDOWN</div>

      <div style={{ position: 'relative', height: 180 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={currencyData} cx="50%" cy="50%" innerRadius={52} outerRadius={76}
              paddingAngle={3} dataKey="value"
              onMouseEnter={(_, i) => setActive(i)} onMouseLeave={() => setActive(null)}
              animationBegin={200} animationDuration={900}>
              {currencyData.map((entry, i) => (
                <Cell key={i} fill={entry.color}
                  opacity={active === null || active === i ? 1 : 0.4}
                  stroke="none" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center', pointerEvents: 'none' }}>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)', lineHeight: 1.1 }}>
            {active !== null ? currencyData[active].value + '%' : '100%'}
          </div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: 'var(--text-muted)' }}>
            {active !== null ? currencyData[active].name : 'Total'}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
        {currencyData.map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: c.color, boxShadow: `0 0 6px ${c.color}`, flexShrink: 0 }} />
            <span style={{ fontFamily: 'Inter', fontSize: '0.8rem', color: 'var(--text-secondary)', flex: 1 }}>{c.name}</span>
            <div style={{ flex: 2, height: 4, background: 'var(--bg-elevated)', borderRadius: 2, overflow: 'hidden' }}>
              <motion.div initial={{ width: 0 }} whileInView={{ width: `${c.value}%` }}
                viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] }}
                style={{ height: '100%', background: c.color, borderRadius: 2 }} />
            </div>
            <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: '0.75rem', color: c.color, width: 32, textAlign: 'right' }}>{c.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SpendingBreakdown() {
  const total = spendingData.reduce((s, d) => s + d.amount, 0);
  return (
    <div className="card" style={{ padding: '22px 20px' }}>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 4 }}>Spending Breakdown</div>
      <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '1px', marginBottom: 20 }}>THIS MONTH</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {spendingData.map((item, i) => {
          const pct = ((item.amount / total) * 100).toFixed(0);
          return (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.9rem', width: 22, textAlign: 'center' }}>{item.icon}</span>
                  <span style={{ fontFamily: 'Inter', fontWeight: 500, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{item.category}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: '0.8rem', color: 'var(--text-primary)' }}>
                    ${item.amount.toLocaleString()}
                  </span>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'var(--text-muted)', width: 28 }}>{pct}%</span>
                </div>
              </div>
              <div style={{ height: 5, background: 'var(--bg-elevated)', borderRadius: 3, overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}
                  style={{ height: '100%', background: `linear-gradient(90deg, ${item.color}, ${item.color}aa)`, borderRadius: 3, boxShadow: `0 0 6px ${item.color}60` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'Inter', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total spending</span>
        <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
          ${total.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
