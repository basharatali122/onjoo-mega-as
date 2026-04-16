import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useSocket } from '../hooks/useSocket';
import { useGame } from '../hooks/useGame';
import { LayoutDashboard, Bot, LogOut, Wifi, WifiOff, ChevronRight } from 'lucide-react';

const PROFILE = 'Profile_1';

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  return `${r},${g},${b}`;
}

export default function Layout({ children, title }) {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();
  const location         = useLocation();
  const { connected }    = useSocket();
  const { game }         = useGame();

  const handleLogout = async () => { await logout(); navigate('/login'); };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard',              path: '/' },
    { icon: Bot,             label: PROFILE.replace('_', ' '), path: `/profile/${PROFILE}` },
  ];

  const rgb = hexToRgb(game.color);

  return (
    <div className="layout-root">
      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <aside className="sidebar">

        {/* Logo */}
        <div style={{
          padding: '18px 20px', borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{ fontSize: 24, lineHeight: 1, flexShrink: 0 }}>{game.emoji}</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: '-0.3px', color: game.color }}>
              {game.label}
            </div>
            <div style={{
              fontSize: 8, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)',
              letterSpacing: 1.5, textTransform: 'uppercase',
            }}>Wheel Claimer</div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '14px 8px', overflowY: 'auto' }}>
          <div style={{
            fontSize: 8, fontWeight: 700, letterSpacing: 2,
            color: 'var(--text-muted)', textTransform: 'uppercase',
            padding: '6px 12px 8px',
          }}>Navigation</div>

          {navItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} className={`nav-item ${isActive ? 'active' : ''}`}>
                <item.icon size={14} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {isActive && <ChevronRight size={11} />}
              </Link>
            );
          })}

          {/* ── Game Server Info (static — MegaSpin only) ─────────────── */}
          <div style={{
            fontSize: 8, fontWeight: 700, letterSpacing: 2,
            color: 'var(--text-muted)', textTransform: 'uppercase',
            padding: '14px 12px 6px',
          }}>Game Server</div>

          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 12px', borderRadius: 6,
            border: `1px solid rgba(${rgb},0.35)`,
            background: `rgba(${rgb},0.08)`,
          }}>
            <span style={{ fontSize: 14, flexShrink: 0 }}>{game.emoji}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: game.color }}>
                {game.label}
              </div>
              <div style={{
                fontSize: 8, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)',
                letterSpacing: 0.5, marginTop: 1,
              }}>
                {game.LOGIN_WS_URL.replace(/wss?:\/\//, '').split('/')[0]}
              </div>
            </div>
            <span style={{
              fontSize: 7, fontFamily: 'var(--font-mono)',
              color: 'var(--text-muted)', letterSpacing: 0.5,
              background: 'rgba(255,255,255,0.06)', padding: '1px 4px', borderRadius: 3,
            }}>1-SPIN</span>
          </div>
        </nav>

        {/* Footer */}
        <div style={{ padding: '12px 8px', borderTop: '1px solid var(--border)' }}>
          {/* Connection */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 7,
            padding: '5px 12px', marginBottom: 4,
            fontFamily: 'var(--font-mono)', fontSize: 9,
            color: connected ? 'var(--success)' : 'var(--text-muted)',
          }}>
            {connected ? <Wifi size={11} /> : <WifiOff size={11} />}
            {connected ? 'LIVE' : 'OFFLINE'}
          </div>

          {/* Active game badge in footer */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '4px 12px', marginBottom: 4,
            background: `rgba(${rgb},0.08)`,
            borderRadius: 4,
          }}>
            <span style={{ fontSize: 10 }}>{game.emoji}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: game.color, letterSpacing: 1 }}>
              {game.shortLabel} · {game.LOGIN_WS_URL.replace(/wss?:\/\//, '').split('/')[0].split(':')[0]}
            </span>
          </div>

          {/* User row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 12px' }}>
            <div style={{
              width: 26, height: 26, borderRadius: '50%',
              background: `rgba(${rgb},0.15)`, border: `1px solid rgba(${rgb},0.3)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 700, color: game.color, flexShrink: 0,
            }}>
              {user?.email?.[0]?.toUpperCase() || 'U'}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: 11, color: 'var(--text-primary)', fontWeight: 600,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
              }}>
                {user?.email?.split('@')[0]}
              </div>
            </div>
            <button onClick={handleLogout} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--text-muted)', padding: 4, display: 'flex',
              borderRadius: 4, transition: 'color 0.12s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--danger)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              <LogOut size={13} />
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main content ───────────────────────────────────────────────── */}
      <main className="main-content">
        <div style={{ marginBottom: 22, display: 'flex', alignItems: 'center', gap: 12 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.3px', flex: 1 }}>{title}</h2>
          {/* Active game pill in topbar */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '4px 10px', borderRadius: 20,
            border: `1px solid rgba(${rgb},0.35)`,
            background: `rgba(${rgb},0.08)`,
            fontSize: 10, fontFamily: 'var(--font-mono)', color: game.color,
          }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: game.color, display: 'inline-block' }} />
            {game.shortLabel}
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}
