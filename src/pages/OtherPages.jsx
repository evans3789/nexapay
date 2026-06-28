import { motion } from 'framer-motion';
import TransactionList from '../components/TransactionList';
import WalletCards from '../components/WalletCards';
import { cards } from '../data/mockData';

function PageHeader({ title, subtitle }) {
  return (
    <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }} style={{ marginBottom: 28 }}>
      <h1 style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: 'clamp(1.4rem,2.5vw,1.9rem)', color: 'var(--text-primary)', marginBottom: 4 }}>{title}</h1>
      <p style={{ fontFamily: 'Inter', fontSize: '0.88rem', color: 'var(--text-muted)' }}>{subtitle}</p>
    </motion.div>
  );
}

export function Transactions() {
  return (
    <div className="page-content">
      <PageHeader title="Transactions" subtitle="Full transaction history across all accounts." />
      <TransactionList limit={20} />
    </div>
  );
}

export function Cards() {
  return (
    <div className="page-content">
      <PageHeader title="My Cards" subtitle="Manage your payment cards and virtual accounts." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 20 }}>
        {cards.map((card, i) => (
          <motion.div key={card.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }} className="card" style={{ padding: 20 }}>
            <div style={{ height: 170, borderRadius: 12, background: card.color, position: 'relative', overflow: 'hidden', marginBottom: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 20, boxShadow: `0 8px 32px ${card.glow}40` }}>
              <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 4 }}>{card.label}</div>
                  <div style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: '1.25rem', color: '#fff' }}>
                    {card.currency === 'USD' ? '$' : card.currency === 'EUR' ? '€' : '£'}{card.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </div>
                </div>
                <div style={{ fontFamily: 'Space Grotesk', fontWeight: 800, color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem' }}>{card.type}</div>
              </div>
              <div>
                <div style={{ fontFamily: 'JetBrains Mono', letterSpacing: '3px', color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', marginBottom: 8 }}>{card.number}</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: 'rgba(255,255,255,0.55)' }}>Expires {card.expires}</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button className="btn btn-ghost" style={{ justifyContent: 'center', fontSize: '0.78rem', padding: '8px' }}>Freeze Card</button>
              <button className="btn btn-purple" style={{ justifyContent: 'center', fontSize: '0.78rem', padding: '8px' }}>Manage</button>
            </div>
          </motion.div>
        ))}
        {/* Add card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          style={{ borderRadius: 16, border: '2px dashed var(--border-mid)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12, minHeight: 260, cursor: 'none', transition: 'border-color 0.2s' }}
          whileHover={{ borderColor: 'var(--purple-500)', background: 'rgba(139,92,246,0.04)' }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(139,92,246,0.1)', border: '1px solid var(--border-mid)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', color: 'var(--purple-400)' }}>+</div>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Add New Card</div>
        </motion.div>
      </div>
    </div>
  );
}

export function Wallets() {
  return (
    <div className="page-content">
      <PageHeader title="Wallets" subtitle="Manage your multi-currency wallets." />
      <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: 20 }}>
        <WalletCards />
        <div className="card" style={{ padding: 22 }}>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 20 }}>Balance History</div>
          {[{ label: 'USD Business', balance: '$82,540.00', change: '+8.2%', color: '#8B5CF6' }, { label: 'EUR Reserve', balance: '€34,280.50', change: '+3.1%', color: '#A78BFA' }, { label: 'GBP Operating', balance: '£18,920.75', change: '-1.4%', color: '#F472B6' }].map((w, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: w.color, boxShadow: `0 0 8px ${w.color}` }} />
                <span style={{ fontFamily: 'Inter', fontWeight: 500, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{w.label}</span>
              </div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{w.balance}</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: w.change.startsWith('+') ? '#34D399' : '#F87171', background: w.change.startsWith('+') ? 'rgba(52,211,153,0.1)' : 'rgba(248,113,113,0.1)', padding: '2px 7px', borderRadius: 5 }}>{w.change}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Transfers() {
  const recent = [
    { name: 'Apex Ltd', amount: '$38,000', direction: 'out', flag: '🇬🇧' },
    { name: 'NordTech AS', amount: '€17,500', direction: 'in', flag: '🇳🇴' },
    { name: 'Design Co', amount: '$5,200', direction: 'out', flag: '🇺🇸' },
  ];
  return (
    <div className="page-content">
      <PageHeader title="Transfers" subtitle="Send, receive, and manage international payments." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card" style={{ padding: 28 }}>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 24 }}>Send Money</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ display: 'block', fontFamily: 'JetBrains Mono', fontSize: '0.65rem', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>Recipient</label>
              <input className="np-input" placeholder="Name, email, or account number" />
            </div>
            <div>
              <label style={{ display: 'block', fontFamily: 'JetBrains Mono', fontSize: '0.65rem', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>Amount</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontFamily: 'JetBrains Mono', fontWeight: 700, color: 'var(--purple-400)' }}>$</span>
                <input className="np-input" placeholder="0.00" style={{ paddingLeft: 28 }} type="number" />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontFamily: 'JetBrains Mono', fontSize: '0.65rem', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>Note (optional)</label>
              <input className="np-input" placeholder="What's this for?" />
            </div>
            <motion.button whileTap={{ scale: 0.97 }} className="btn btn-purple" style={{ justifyContent: 'center', width: '100%', padding: '13px', fontSize: '0.92rem', marginTop: 8 }}>
              Send Transfer →
            </motion.button>
          </div>
        </div>
        <div className="card" style={{ padding: 28 }}>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 20 }}>Recent Transfers</div>
          {recent.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>{r.flag}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{r.name}</div>
                <div style={{ fontFamily: 'Inter', fontSize: '0.72rem', color: 'var(--text-muted)' }}>Wire transfer</div>
              </div>
              <div style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: '0.9rem', color: r.direction === 'in' ? '#34D399' : 'var(--text-primary)' }}>
                {r.direction === 'in' ? '+' : '-'}{r.amount}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Settings() {
  const { theme, toggle } = { theme: 'dark', toggle: () => {} };
  return (
    <div className="page-content">
      <PageHeader title="Settings" subtitle="Manage your account preferences and security." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {[
          { title: 'Profile', items: ['Display Name: James Doe', 'Email: james@nexapay.com', 'Phone: +44 7700 900123', 'Timezone: UTC+0 (London)'] },
          { title: 'Security', items: ['Two-Factor Auth: Enabled ✓', 'Password: Last changed 30d ago', 'Active Sessions: 2 devices', 'API Keys: 3 active'] },
          { title: 'Notifications', items: ['Transaction alerts: On', 'Weekly summary: On', 'Security alerts: On', 'Marketing emails: Off'] },
          { title: 'Preferences', items: ['Default Currency: USD', 'Language: English (UK)', 'Date Format: DD/MM/YYYY', 'Theme: Toggle below'] },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }} className="card" style={{ padding: 24 }}>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 16 }}>{s.title}</div>
            {s.items.map((item, j) => (
              <div key={j} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-subtle)', fontFamily: 'Inter', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                {item}
                <button className="btn btn-ghost" style={{ padding: '4px 10px', fontSize: '0.7rem' }}>Edit</button>
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function Help() {
  const faqs = [
    { q: 'How do I add a new card?', a: 'Go to Cards → Add New Card and follow the verification steps.' },
    { q: 'What are the transfer limits?', a: 'Standard accounts: $50k/day. Business accounts: $500k/day.' },
    { q: 'How long do international transfers take?', a: 'SWIFT transfers: 1–3 business days. SEPA: same-day within EU.' },
    { q: 'Is my money insured?', a: 'Yes — balances are protected up to £85,000 under FSCS.' },
  ];
  return (
    <div className="page-content">
      <PageHeader title="Help & Support" subtitle="Find answers or reach our support team." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 20 }}>FAQs</div>
          {faqs.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.08 }}
              style={{ marginBottom: 18 }}>
              <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: '0.85rem', color: 'var(--purple-400)', marginBottom: 5 }}>Q: {f.q}</div>
              <div style={{ fontFamily: 'Inter', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>A: {f.a}</div>
            </motion.div>
          ))}
        </div>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 20 }}>Contact Support</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <input className="np-input" placeholder="Your name" />
            <input className="np-input" placeholder="Subject" />
            <textarea className="np-input" rows={5} placeholder="Describe your issue..." style={{ resize: 'vertical', lineHeight: 1.6 }} />
            <motion.button whileTap={{ scale: 0.97 }} className="btn btn-purple" style={{ justifyContent: 'center' }}>Send Message</motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
