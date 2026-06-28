import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { liveTickers } from '../data/mockData';

function LiveTicker() {
  const [idx, setIdx] = useState(0);
  const [prices, setPrices] = useState(liveTickers.map(t => ({ ...t })));

  // Simulate live price updates
  useEffect(() => {
    const iv = setInterval(() => {
      setPrices(prev => prev.map(p => ({
        ...p,
        price: p.price * (1 + (Math.random() - 0.499) * 0.003),
        change: p.change + (Math.random() - 0.5) * 0.05,
      })));
    }, 2000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => setIdx(i => (i + 1) % prices.length), 2500);
    return () => clearInterval(iv);
  }, [prices.length]);

  const t = prices[idx];
  const up = t.change >= 0;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: 8, minWidth: 200 }}>
      <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>LIVE</span>
      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#34D399', boxShadow: '0 0 6px #34D399', animation: 'blink 1.5s ease-in-out infinite' }} />
      <AnimatePresence mode="wait">
        <motion.div key={idx}
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 600, fontSize: '0.75rem', color: 'var(--text-primary)' }}>{t.symbol}</span>
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: 'var(--text-primary)', fontWeight: 500 }}>
            {t.price < 10 ? t.price.toFixed(4) : t.price.toFixed(2)}
          </span>
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: up ? '#34D399' : '#F87171', fontWeight: 600 }}>
            {up ? '▲' : '▼'} {Math.abs(t.change).toFixed(2)}%
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function NotificationBell() {
  const [open, setOpen] = useState(false);
  const notifs = [
    { icon: '💸', text: 'Payment received: $12,400 from Stripe', time: '2 min', color: '#34D399' },
    { icon: '⚠', text: 'Large transfer pending approval', time: '15 min', color: '#FBBF24' },
    { icon: '🔒', text: 'New login from Chrome / London', time: '1 hr', color: '#8B5CF6' },
  ];

  return (
    <div style={{ position: 'relative' }}>
      <motion.button whileTap={{ scale: 0.9 }} onClick={() => setOpen(!open)}
        style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'none', position: 'relative' }}>
        <span style={{ fontSize: '1rem' }}>🔔</span>
        <div style={{ position: 'absolute', top: 8, right: 8, width: 8, height: 8, borderRadius: '50%', background: '#F472B6', boxShadow: '0 0 6px #F472B6', border: '1px solid var(--bg-elevated)' }} />
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            style={{ position: 'absolute', top: '110%', right: 0, width: 300, background: 'var(--bg-card)', border: '1px solid var(--border-mid)', borderRadius: 14, boxShadow: '0 16px 40px rgba(0,0,0,0.4)', zIndex: 500, overflow: 'hidden' }}>
            <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>Notifications</span>
              <span className="badge badge-purple">3 new</span>
            </div>
            {notifs.map((n, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', gap: 12, alignItems: 'flex-start', cursor: 'none' }}
                whileHover={{ background: 'var(--bg-card-hover)' }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `${n.color}18`, border: `1px solid ${n.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', flexShrink: 0 }}>{n.icon}</div>
                <div>
                  <div style={{ fontFamily: 'Inter', fontSize: '0.8rem', color: 'var(--text-primary)', lineHeight: 1.4, marginBottom: 3 }}>{n.text}</div>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'var(--text-muted)' }}>{n.time} ago</div>
                </div>
              </motion.div>
            ))}
            <div style={{ padding: '10px 16px', textAlign: 'center' }}>
              <button style={{ fontFamily: 'Space Grotesk', fontSize: '0.78rem', color: 'var(--purple-400)', background: 'none', border: 'none', cursor: 'none' }}>View all notifications</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Topbar({ collapsed }) {
  const sidebarW = collapsed ? 72 : 260;

  return (
    <div style={{
      position: 'fixed', top: 0, right: 0, left: sidebarW,
      height: 64, zIndex: 100,
      background: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border-subtle)',
      display: 'flex', alignItems: 'center',
      padding: '0 28px', gap: 16,
      transition: 'left 0.35s ease',
    }}>
      {/* Search */}
      <div style={{ flex: 1, maxWidth: 320, position: 'relative' }}>
        <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', fontSize: '0.85rem' }}>🔍</span>
        <input className="np-input" placeholder="Search transactions, cards..." style={{ paddingLeft: 36, height: 38, fontSize: '0.83rem' }} />
      </div>

      <div style={{ flex: 1 }} />

      {/* Live ticker */}
      <LiveTicker />

      {/* Date */}
      <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
        {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
      </div>

      {/* Notifications */}
      <NotificationBell />

      {/* Avatar */}
      <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#F472B6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.8rem', color: '#fff', flexShrink: 0, boxShadow: '0 0 12px rgba(139,92,246,0.4)' }}>JD</div>
    </div>
  );
}
