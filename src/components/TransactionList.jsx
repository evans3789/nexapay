import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { transactions as initialTxns } from '../data/mockData';

const newTxns = [
  { id: 'TXN-LIVE', name: 'Shopify Store', type: 'Payment received', amount: +3240, currency: 'USD', time: 'Just now', avatar: 'S', color: '#34D399', status: 'completed' },
  { id: 'TXN-LIVE2', name: 'Notion Pro', type: 'Subscription', amount: -160, currency: 'USD', time: 'Just now', avatar: 'N', color: '#8B5CF6', status: 'pending' },
];

export default function TransactionList({ limit = 6, showHeader = true }) {
  const [txns, setTxns] = useState(initialTxns.slice(0, limit));
  const [filter, setFilter] = useState('All');
  const [newAlert, setNewAlert] = useState(null);

  // Simulate live incoming transaction
  useEffect(() => {
    const t = setTimeout(() => {
      const pick = newTxns[Math.floor(Math.random() * newTxns.length)];
      setNewAlert(pick);
      setTxns(prev => [pick, ...prev.slice(0, limit - 1)]);
      setTimeout(() => setNewAlert(null), 3500);
    }, 6000);
    return () => clearTimeout(t);
  }, [limit]);

  const filters = ['All', 'Received', 'Sent', 'Pending'];
  const filtered = txns.filter(t => {
    if (filter === 'Received') return t.amount > 0;
    if (filter === 'Sent')     return t.amount < 0;
    if (filter === 'Pending')  return t.status === 'pending';
    return true;
  });

  return (
    <div className="card" style={{ padding: '22px 20px', position: 'relative' }}>
      {/* Live toast */}
      <AnimatePresence>
        {newAlert && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute', top: -52, left: 16, right: 16,
              background: 'var(--bg-elevated)',
              border: '1px solid rgba(52,211,153,0.3)',
              borderRadius: 10, padding: '10px 14px',
              display: 'flex', alignItems: 'center', gap: 10,
              boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
              zIndex: 50,
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#34D399', boxShadow: '0 0 8px #34D399', flexShrink: 0 }} />
            <span style={{ fontFamily: 'Inter', fontSize: '0.78rem', color: 'var(--text-primary)' }}>
              New transaction: <strong>{newAlert.name}</strong> — {newAlert.amount > 0 ? '+' : ''}${Math.abs(newAlert.amount).toLocaleString()}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {showHeader && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 2 }}>Recent Transactions</div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>LIVE UPDATES</div>
            </div>
            <button className="btn btn-ghost" style={{ fontSize: '0.75rem', padding: '6px 12px' }}>View all</button>
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
            {filters.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{
                  padding: '4px 12px', borderRadius: 6, border: `1px solid ${filter === f ? 'var(--purple-500)' : 'var(--border-subtle)'}`,
                  background: filter === f ? 'rgba(139,92,246,0.15)' : 'transparent',
                  color: filter === f ? 'var(--purple-400)' : 'var(--text-muted)',
                  fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: '0.75rem',
                  cursor: 'none', transition: 'all 0.2s',
                }}>{f}</button>
            ))}
          </div>
        </>
      )}

      {/* List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <AnimatePresence mode="popLayout">
          {filtered.map((txn, i) => (
            <motion.div key={txn.id}
              layout
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16, height: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              whileHover={{ background: 'var(--bg-card-hover)', x: 3 }}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 10px', borderRadius: 10, cursor: 'none',
                transition: 'background 0.2s',
                borderBottom: i < filtered.length - 1 ? '1px solid var(--border-subtle)' : 'none',
              }}
            >
              {/* Avatar */}
              <div style={{
                width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                background: `${txn.color}18`, border: `1px solid ${txn.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.85rem', color: txn.color,
              }}>{txn.avatar}</div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{txn.name}</div>
                <div style={{ fontFamily: 'Inter', fontSize: '0.72rem', color: 'var(--text-muted)' }}>{txn.type} · {txn.time}</div>
              </div>

              {/* Status */}
              <div style={{ flexShrink: 0 }}>
                {txn.status === 'pending' && (
                  <span className="badge badge-amber" style={{ marginRight: 8, fontSize: '0.62rem' }}>pending</span>
                )}
              </div>

              {/* Amount */}
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{
                  fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: '0.88rem',
                  color: txn.amount > 0 ? '#34D399' : 'var(--text-primary)',
                }}>
                  {txn.amount > 0 ? '+' : ''}{txn.amount.toLocaleString('en-US', { style: 'currency', currency: txn.currency, minimumFractionDigits: 0 })}
                </div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.62rem', color: 'var(--text-faint)' }}>{txn.id}</div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
