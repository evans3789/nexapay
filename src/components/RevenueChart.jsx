import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { revenueData } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)',
      borderRadius: 10, padding: '12px 16px', boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    }}>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color }} />
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{p.name}:</span>
          <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 600, fontSize: '0.82rem', color: 'var(--text-primary)' }}>
            ${p.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

const tabs = ['Area', 'Bar'];
const ranges = ['6M', '12M'];

export default function RevenueChart() {
  const [chartType, setChartType] = useState('Area');
  const [range, setRange] = useState('12M');

  const data = range === '6M' ? revenueData.slice(6) : revenueData;

  return (
    <div className="card" style={{ padding: '24px', height: '100%' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 3 }}>Revenue Overview</div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>INCOME · EXPENSES · PROFIT</div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {/* Chart type */}
          <div style={{ display: 'flex', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: 8, padding: 3, gap: 2 }}>
            {tabs.map(t => (
              <button key={t} onClick={() => setChartType(t)}
                style={{
                  padding: '5px 12px', borderRadius: 6, border: 'none', cursor: 'none',
                  fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: '0.75rem',
                  background: chartType === t ? 'var(--purple-600)' : 'transparent',
                  color: chartType === t ? '#fff' : 'var(--text-muted)',
                  transition: 'all 0.2s',
                }}>{t}</button>
            ))}
          </div>
          {/* Range */}
          <div style={{ display: 'flex', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: 8, padding: 3, gap: 2 }}>
            {ranges.map(r => (
              <button key={r} onClick={() => setRange(r)}
                style={{
                  padding: '5px 12px', borderRadius: 6, border: 'none', cursor: 'none',
                  fontFamily: 'JetBrains Mono', fontWeight: 600, fontSize: '0.72rem',
                  background: range === r ? 'rgba(139,92,246,0.2)' : 'transparent',
                  color: range === r ? 'var(--purple-400)' : 'var(--text-muted)',
                  transition: 'all 0.2s',
                }}>{r}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <motion.div key={`${chartType}-${range}`}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'Area' ? (
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#8B5CF6" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#34D399" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#34D399" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#F472B6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#F472B6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.07)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontFamily: 'JetBrains Mono', fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontFamily: 'JetBrains Mono', fontSize: 10, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontFamily: 'Space Grotesk', fontSize: '0.78rem', color: 'var(--text-secondary)', paddingTop: 12 }} />
              <Area type="monotone" dataKey="revenue"  name="Revenue"  stroke="#8B5CF6" strokeWidth={2.5} fill="url(#gradRevenue)"  dot={false} activeDot={{ r: 5, fill: '#8B5CF6', strokeWidth: 0 }} />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#F472B6" strokeWidth={2}   fill="url(#gradExpenses)" dot={false} activeDot={{ r: 5, fill: '#F472B6', strokeWidth: 0 }} />
              <Area type="monotone" dataKey="profit"   name="Profit"   stroke="#34D399" strokeWidth={2.5} fill="url(#gradProfit)"   dot={false} activeDot={{ r: 5, fill: '#34D399', strokeWidth: 0 }} />
            </AreaChart>
          ) : (
            <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }} barCategoryGap="28%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.07)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontFamily: 'JetBrains Mono', fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontFamily: 'JetBrains Mono', fontSize: 10, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontFamily: 'Space Grotesk', fontSize: '0.78rem', color: 'var(--text-secondary)', paddingTop: 12 }} />
              <Bar dataKey="revenue"  name="Revenue"  fill="#8B5CF6" radius={[4,4,0,0]} opacity={0.9} />
              <Bar dataKey="expenses" name="Expenses" fill="#F472B6" radius={[4,4,0,0]} opacity={0.8} />
              <Bar dataKey="profit"   name="Profit"   fill="#34D399" radius={[4,4,0,0]} opacity={0.9} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </motion.div>

      {/* Summary row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
        {[
          { label: 'Total Revenue', value: '$886k', color: '#8B5CF6', delta: '+18%' },
          { label: 'Total Expenses', value: '$467k', color: '#F472B6', delta: '+11%' },
          { label: 'Net Profit',    value: '$419k', color: '#34D399', delta: '+26%' },
        ].map(s => (
          <div key={s.label} style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: '1.1rem', color: s.color, marginBottom: 2 }}>{s.value}</div>
            <div style={{ fontFamily: 'Inter', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 3 }}>{s.label}</div>
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', fontWeight: 700, color: '#34D399', background: 'rgba(52,211,153,0.1)', padding: '1px 6px', borderRadius: 4 }}>{s.delta} YoY</span>
          </div>
        ))}
      </div>
    </div>
  );
}
