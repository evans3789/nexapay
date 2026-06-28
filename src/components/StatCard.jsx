import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

function useCounter(end, duration = 1800, decimals = 0) {
  const [val, setVal] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setVal(parseFloat((ease * end).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, end, duration, decimals]);

  return [ref, val];
}

export default function StatCard({ label, value, prev, prefix = '', suffix = '', decimals = 0, color = '#8B5CF6', icon, delay = 0 }) {
  const pct = prev > 0 ? ((value - prev) / prev * 100).toFixed(1) : '0.0';
  const up = parseFloat(pct) >= 0;
  const [ref, count] = useCounter(value, 1800, decimals);

  const formatted = decimals > 0
    ? count.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : count.toLocaleString('en-US');

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="card"
      style={{ padding: '22px 24px', position: 'relative', overflow: 'hidden', cursor: 'none' }}
      whileHover={{ y: -4, boxShadow: `0 12px 40px rgba(0,0,0,0.3), 0 0 0 1px rgba(139,92,246,0.2)` }}
    >
      {/* Glow orb */}
      <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: `${color}14`, filter: 'blur(24px)', pointerEvents: 'none' }} />

      {/* Animated border glow on hover */}
      <div style={{ position: 'absolute', inset: 0, borderRadius: 16, background: `linear-gradient(135deg, ${color}08, transparent)`, pointerEvents: 'none' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, position: 'relative' }}>
        <div style={{ fontFamily: 'Inter', fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-secondary)', letterSpacing: '0.2px' }}>{label}</div>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: `${color}15`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>{icon}</div>
      </div>

      <div style={{ position: 'relative' }}>
        <div style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: 'clamp(1.4rem,2.5vw,1.9rem)', color: 'var(--text-primary)', lineHeight: 1.1, marginBottom: 10 }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.7em', fontWeight: 600 }}>{prefix}</span>
          {formatted}
          <span style={{ color: 'var(--text-muted)', fontSize: '0.6em', fontWeight: 500, marginLeft: 2 }}>{suffix}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', fontWeight: 700, color: up ? '#34D399' : '#F87171', background: up ? 'rgba(52,211,153,0.1)' : 'rgba(248,113,113,0.1)', padding: '2px 7px', borderRadius: 5 }}>
            {up ? '▲' : '▼'} {Math.abs(pct)}%
          </span>
          <span style={{ fontFamily: 'Inter', fontSize: '0.72rem', color: 'var(--text-muted)' }}>vs last month</span>
        </div>
      </div>

      {/* Bottom accent line */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${color}, transparent)`, borderRadius: '0 0 16px 16px', opacity: 0.5 }} />
    </motion.div>
  );
}
