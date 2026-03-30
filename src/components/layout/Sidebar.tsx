'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  DollarSign,
  Zap,
  Settings,
  Sparkles,
  LogOut,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/agenda', icon: CalendarDays, label: 'Agenda' },
  { href: '/clientes', icon: Users, label: 'Clientes' },
  { href: '/financeiro', icon: DollarSign, label: 'Financeiro' },
  { href: '/automacoes', icon: Zap, label: 'Automações' },
  { href: '/configuracoes', icon: Settings, label: 'Configurações' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const notifications = useStore((s) => s.notifications);
  const unreadCount = notifications.filter((n) => !n.read).length;

  function handleLogout() {
    document.cookie = 'renier-auth=; path=/; max-age=0';
    router.push('/login');
  }

  return (
    <aside style={{
      width: '64px',
      minHeight: '100vh',
      background: '#111118',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '16px 0',
      position: 'fixed',
      left: 0,
      top: 0,
      bottom: 0,
      zIndex: 50,
    }}>
      {/* Logo */}
      <div style={{
        width: '40px',
        height: '40px',
        background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '24px',
        boxShadow: '0 0 20px rgba(139,92,246,0.4)',
        fontSize: '18px',
        color: '#fff',
        flexShrink: 0,
      }}>
        <Sparkles size={18} />
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px', width: '100%', padding: '0 8px' }}>
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              title={label}
              style={{
                width: '100%',
                height: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '10px',
                background: active ? 'rgba(139,92,246,0.15)' : 'transparent',
                color: active ? '#8B5CF6' : '#8B8B9A',
                transition: 'all 0.15s ease',
                position: 'relative',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  e.currentTarget.style.color = '#F8F8FF';
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = '#8B8B9A';
                }
              }}
            >
              {active && (
                <div style={{
                  position: 'absolute',
                  left: 0,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '3px',
                  height: '20px',
                  background: 'linear-gradient(to bottom, #8B5CF6, #EC4899)',
                  borderRadius: '0 2px 2px 0',
                }} />
              )}
              <Icon size={18} />
              {href === '/dashboard' && unreadCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '6px',
                  right: '6px',
                  width: '8px',
                  height: '8px',
                  background: '#EF4444',
                  borderRadius: '50%',
                }} />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom: avatar + logout */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', padding: '0 8px' }}>
        <button
          onClick={handleLogout}
          title="Sair"
          style={{
            width: '44px',
            height: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '10px',
            background: 'transparent',
            border: 'none',
            color: '#8B8B9A',
            cursor: 'pointer',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(239,68,68,0.1)';
            e.currentTarget.style.color = '#EF4444';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#8B8B9A';
          }}
        >
          <LogOut size={16} />
        </button>
        <div style={{
          width: '36px',
          height: '36px',
          background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '13px',
          fontWeight: '600',
          color: '#fff',
          cursor: 'pointer',
          flexShrink: 0,
        }}>
          A
        </div>
      </div>
    </aside>
  );
}
