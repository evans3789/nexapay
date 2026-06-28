import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { to: '/',            icon: '⬡', label: 'Dashboard' },
  { to: '/analytics',   icon: '◈', label: 'Analytics' },
  { to: '/wallets',     icon: '◎', label: 'Wallets' },
  { to: '/transactions',icon: '↕', label: 'Transactions' },
  { to: '/cards',       icon: '▭', label: 'Cards' },
  { to: '/transfers',   icon: '→', label: 'Transfers' },
];

const bottomItems = [
  { to: '/settings', icon: '⚙', label: 'Settings' },
  { to: '/help',     icon: '?', label: 'Help' },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const { pathname } = useLocation();
  const { theme, toggle } = useTheme();

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, bottom: 0,
        zIndex: 200, overflow: 'hidden',
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--border-subtle)',
        display: 'flex', flexDirection: 'column',
        boxShadow: '4px 0 24px rgba(0,0,0,0.3)',
      }}
    >
      {/* Logo */}
      <div style={{ padding: '22px 20px 18px', borderBottom: '1px solid var(--border-subtle)', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, overflow: 'hidden' }}>
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              background: 'linear-gradient(135deg, #7C3AED, #8B5CF6, #A78BFA)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 16px rgba(139,92,246,0.5)',
              fontSize: '1rem',
            }}
          >₦</motion.div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}>
                <div style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)', lineHeight: 1.1 }}>NexaPay</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.62rem', color: 'var(--text-muted)', letterSpacing: '1.5px' }}>FINANCE OS</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto', overflowX: 'hidden' }}>
        <div style={{ marginBottom: 8 }}>
          {!collapsed && <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.58rem', letterSpacing: '2.5px', textTransform: 'uppercase', color: 'var(--text-faint)', padding: '4px 10px 8px' }}>Main</div>}
          {navItems.map(item => {
            const active = pathname === item.to;
            return (
              <Link key={item.to} to={item.to}
                title={collapsed ? item.label : ''}
                style={{ textDecoration: 'none', display: 'block', marginBottom: 2 }}>
                <motion.div
                  whileHover={{ x: collapsed ? 0 : 4 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: collapsed ? '11px' : '11px 14px',
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    borderRadius: 10,
                    background: active ? 'rgba(139,92,246,0.15)' : 'transparent',
                    border: active ? '1px solid rgba(139,92,246,0.25)' : '1px solid transparent',
                    position: 'relative',
                    transition: 'background 0.2s, border-color 0.2s',
                  }}
                >
                  {active && (
                    <motion.div layoutId="nav-active"
                      style={{ position: 'absolute', left: 0, top: '20%', bottom: '20%', width: 3, borderRadius: 2, background: 'linear-gradient(to bottom, #8B5CF6, #F472B6)', boxShadow: '0 0 8px #8B5CF6' }} />
                  )}
                  <span style={{ fontSize: '1.05rem', color: active ? 'var(--purple-400)' : 'var(--text-muted)', flexShrink: 0, width: 20, textAlign: 'center' }}>{item.icon}</span>
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ fontFamily: 'Space Grotesk', fontWeight: active ? 600 : 500, fontSize: '0.88rem', color: active ? 'var(--text-primary)' : 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom */}
      <div style={{ padding: '10px 10px 16px', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {/* Theme toggle */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={toggle}
          style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: collapsed ? '11px' : '11px 14px',
            justifyContent: collapsed ? 'center' : 'flex-start',
            borderRadius: 10, background: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
            cursor: 'none', width: '100%', transition: 'all 0.2s',
          }}
          title={collapsed ? (theme === 'dark' ? 'Light mode' : 'Dark mode') : ''}
        >
          <span style={{ fontSize: '1rem', flexShrink: 0, width: 20, textAlign: 'center' }}>
            {theme === 'dark' ? '☀' : '🌙'}
          </span>
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ fontFamily: 'Space Grotesk', fontWeight: 500, fontSize: '0.85rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Collapse toggle */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setCollapsed(!collapsed)}
          style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: collapsed ? '11px' : '11px 14px',
            justifyContent: collapsed ? 'center' : 'flex-start',
            borderRadius: 10, background: 'transparent',
            border: '1px solid transparent',
            cursor: 'none', width: '100%',
          }}
        >
          <motion.span animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.3 }}
            style={{ fontSize: '0.9rem', color: 'var(--text-muted)', flexShrink: 0, width: 20, textAlign: 'center' }}>◀</motion.span>
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ fontFamily: 'Space Grotesk', fontWeight: 500, fontSize: '0.85rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                Collapse
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Avatar */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', marginTop: 4 }}>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#F472B6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.82rem', color: '#fff', flexShrink: 0 }}>JD</div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: '0.82rem', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>James Doe</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.62rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Admin</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
