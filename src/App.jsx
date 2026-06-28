import { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import './styles/globals.css';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import { Transactions, Cards, Wallets, Transfers, Settings, Help } from './pages/OtherPages';

/* ── Custom cursor ── */
function Cursor() {
  const dot  = useRef(null);
  const ring = useRef(null);
  const pos  = useRef({ x: -200, y: -200 });
  const rPos = useRef({ x: -200, y: -200 });
  const raf  = useRef(null);

  useEffect(() => {
    const onMove  = e => { pos.current = { x: e.clientX, y: e.clientY }; };
    const onDown  = () => document.body.classList.add('cursor-click');
    const onUp    = () => document.body.classList.remove('cursor-click');
    const onEnter = () => document.body.classList.add('cursor-hover');
    const onLeave = () => document.body.classList.remove('cursor-hover');

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup',   onUp);
    document.querySelectorAll('a,button,[data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    const animate = () => {
      if (dot.current) {
        dot.current.style.left = pos.current.x + 'px';
        dot.current.style.top  = pos.current.y + 'px';
      }
      if (ring.current) {
        rPos.current.x += (pos.current.x - rPos.current.x) * 0.13;
        rPos.current.y += (pos.current.y - rPos.current.y) * 0.13;
        ring.current.style.left = rPos.current.x + 'px';
        ring.current.style.top  = rPos.current.y + 'px';
      }
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup',   onUp);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div id="np-cursor" ref={dot}  />
      <div id="np-ring"   ref={ring} />
    </>
  );
}

/* ── Scroll progress ── */
function ScrollBar() {
  useEffect(() => {
    const bar = document.getElementById('np-scrollbar');
    const fn  = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return <div id="np-scrollbar" />;
}

/* ── Preloader ── */
function Preloader({ onDone }) {
  const [pct,  setPct]  = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => {
      setPct(p => {
        const n = p + Math.random() * 15 + 5;
        if (n >= 100) {
          clearInterval(iv);
          setTimeout(() => setExit(true), 300);
          setTimeout(onDone, 800);
          return 100;
        }
        return n;
      });
    }, 80);
    return () => clearInterval(iv);
  }, [onDone]);

  if (exit) return null;
  return (
    <motion.div exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, zIndex: 999999, background: '#0A0812', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
      <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
        style={{ width: 72, height: 72, borderRadius: 18, background: 'linear-gradient(135deg,#7C3AED,#8B5CF6,#A78BFA)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', boxShadow: '0 0 40px rgba(139,92,246,0.6)' }}>
        ₦
      </motion.div>
      <div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: '1.4rem', color: '#F1ECFF', textAlign: 'center', marginBottom: 4 }}>
          NexaPay
        </motion.div>
        <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', letterSpacing: '3px', color: '#4A3F6B', textAlign: 'center', textTransform: 'uppercase' }}>Finance OS</div>
      </div>
      <div style={{ width: 220 }}>
        <div style={{ height: 2, background: 'rgba(139,92,246,0.15)', borderRadius: 1, overflow: 'hidden', marginBottom: 10 }}>
          <motion.div animate={{ width: `${Math.min(pct, 100)}%` }} transition={{ duration: 0.12 }}
            style={{ height: '100%', background: 'linear-gradient(90deg,#7C3AED,#8B5CF6,#F472B6)', boxShadow: '0 0 10px #8B5CF6' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: '#4A3F6B' }}>
          <span>Loading dashboard</span>
          <span>{Math.min(Math.round(pct), 100)}%</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Page transition wrapper ── */
function PageWrapper({ children }) {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname}
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}>
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function AppInner() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const sidebarW = collapsed ? 72 : 260;

  return (
    <div className="dashboard-layout">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="main-content" style={{ marginLeft: sidebarW }}>
        <Topbar collapsed={collapsed} />
        <div style={{ paddingTop: 64 }}>
          <PageWrapper>
            <Routes location={location} key={location.pathname}>
              <Route path="/"             element={<Dashboard />} />
              <Route path="/analytics"    element={<Analytics />} />
              <Route path="/wallets"      element={<Wallets />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/cards"        element={<Cards />} />
              <Route path="/transfers"    element={<Transfers />} />
              <Route path="/settings"     element={<Settings />} />
              <Route path="/help"         element={<Help />} />
            </Routes>
          </PageWrapper>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  return (
    <ThemeProvider>
      <Router>
        <Cursor />
        <ScrollBar />
        {!loaded && <Preloader onDone={() => setLoaded(true)} />}
        <AppInner />
      </Router>
    </ThemeProvider>
  );
}
