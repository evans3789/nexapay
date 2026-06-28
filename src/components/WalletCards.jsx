import { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';
import { cards, balanceHistory } from '../data/mockData';

function MiniSparkline({ color = '#8B5CF6' }) {
  return (
    <ResponsiveContainer width="100%" height={48}>
      <LineChart data={balanceHistory}>
        <Line type="monotone" dataKey="amount" stroke={color} strokeWidth={2} dot={false}
          strokeOpacity={0.8} />
        <Tooltip
          content={({ active, payload }) =>
            active && payload?.length ? (
              <div style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, padding: '4px 8px', fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: '#fff' }}>
                ${payload[0].value.toLocaleString()}
              </div>
            ) : null
          }
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

function CardItem({ card, i }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000, cursor: 'none', flexShrink: 0, width: '100%' }}
      onClick={() => setFlipped(!flipped)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        style={{ position: 'relative', transformStyle: 'preserve-3d', height: 180 }}
      >
        {/* Front */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 16,
          background: card.color, backfaceVisibility: 'hidden',
          boxShadow: `0 12px 40px ${card.glow}40, 0 4px 16px rgba(0,0,0,0.4)`,
          padding: '22px 24px', display: 'flex', flexDirection: 'column',
          justifyContent: 'space-between', overflow: 'hidden',
        }}>
          {/* Decorative circles */}
          <div style={{ position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
          <div style={{ position: 'absolute', bottom: -20, left: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.62rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: 4 }}>{card.label}</div>
              <div style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: '1.3rem', color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                {card.currency === 'USD' ? '$' : card.currency === 'EUR' ? '€' : '£'}
                {card.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: '1rem', color: 'rgba(255,255,255,0.9)', letterSpacing: '-0.5px' }}>{card.type}</div>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.9rem', letterSpacing: '3px', color: 'rgba(255,255,255,0.85)', marginBottom: 12 }}>{card.number}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.58rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 2 }}>Expires</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.82rem', color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>{card.expires}</div>
              </div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.62rem', color: 'rgba(255,255,255,0.5)' }}>Tap to flip</div>
            </div>
          </div>
        </div>

        {/* Back */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 16,
          background: card.color, backfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          boxShadow: `0 12px 40px ${card.glow}40`,
          overflow: 'hidden', display: 'flex', flexDirection: 'column',
        }}>
          <div style={{ height: 44, background: 'rgba(0,0,0,0.3)', margin: '24px 0' }} />
          <div style={{ padding: '0 24px', flex: 1 }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.62rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 6 }}>Security Code</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: 1, height: 32, background: 'rgba(255,255,255,0.12)', borderRadius: 4 }} />
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.9rem', color: '#fff', fontWeight: 700 }}>***</div>
            </div>
            <div style={{ marginTop: 16, fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>
              This card is protected by 256-bit encryption and 3D Secure authentication.
            </div>
          </div>
        </div>
      </motion.div>

      {/* Sparkline below card */}
      <div style={{ marginTop: 10, padding: '0 4px' }}>
        <MiniSparkline color={card.glow} />
      </div>
    </motion.div>
  );
}

export default function WalletCards() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="card" style={{ padding: '22px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 2 }}>My Cards</div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>TAP CARD TO FLIP</div>
        </div>
        <button className="btn btn-ghost" style={{ fontSize: '0.75rem', padding: '6px 12px' }}>+ Add Card</button>
      </div>

      {/* Dots */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {cards.map((_, i) => (
          <button key={i} onClick={() => setActiveIdx(i)}
            style={{
              width: i === activeIdx ? 20 : 7, height: 7, borderRadius: 4,
              background: i === activeIdx ? 'var(--purple-500)' : 'var(--border-mid)',
              border: 'none', cursor: 'none',
              transition: 'all 0.3s', boxShadow: i === activeIdx ? '0 0 8px var(--purple-500)' : 'none',
            }} />
        ))}
      </div>

      <CardItem card={cards[activeIdx]} i={activeIdx} key={activeIdx} />

      {/* Quick actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginTop: 16 }}>
        {[
          { icon: '↑', label: 'Send', color: '#8B5CF6' },
          { icon: '↓', label: 'Receive', color: '#34D399' },
          { icon: '↔', label: 'Swap', color: '#22D3EE' },
        ].map(a => (
          <motion.button key={a.label} whileTap={{ scale: 0.95 }} whileHover={{ y: -2 }}
            style={{ padding: '10px 0', borderRadius: 10, background: `${a.color}10`, border: `1px solid ${a.color}25`, cursor: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: '1rem', color: a.color }}>{a.icon}</span>
            <span style={{ fontFamily: 'Space Grotesk', fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{a.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
