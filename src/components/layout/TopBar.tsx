'use client';

import { useState } from 'react';
import { Bell, Search } from 'lucide-react';
import { useStore } from '@/lib/store';

interface TopBarProps {
  title: string;
  subtitle?: string;
}

export default function TopBar({ title, subtitle }: TopBarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifications = useStore((s) => s.notifications);
  const markRead = useStore((s) => s.markNotificationRead);
  const unread = notifications.filter((n) => !n.read).length;

  const typeColors: Record<string, string> = {
    success: '#10B981',
    warning: '#F59E0B',
    alert: '#EF4444',
    info: '#8B5CF6',
  };

  return (
    <header style={{
      height: '60px',
      background: '#111118',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      position: 'sticky',
      top: 0,
      zIndex: 40,
    }}>
      <div>
        <h1 style={{ fontSize: '16px', fontWeight: '600', color: '#F8F8FF' }}>{title}</h1>
        {subtitle && <p style={{ fontSize: '12px', color: '#8B8B9A', marginTop: '1px' }}>{subtitle}</p>}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Search */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '8px',
          padding: '6px 12px',
          width: '200px',
        }}>
          <Search size={14} style={{ color: '#8B8B9A' }} />
          <input
            placeholder="Buscar..."
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#F8F8FF',
              fontSize: '13px',
              width: '100%',
            }}
          />
        </div>

        {/* Bell */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            style={{
              width: '36px',
              height: '36px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#8B8B9A',
              position: 'relative',
            }}
          >
            <Bell size={16} />
            {unread > 0 && (
              <span style={{
                position: 'absolute',
                top: '4px',
                right: '4px',
                width: '8px',
                height: '8px',
                background: '#EF4444',
                borderRadius: '50%',
              }} />
            )}
          </button>

          {notifOpen && (
            <div style={{
              position: 'absolute',
              right: 0,
              top: '44px',
              width: '320px',
              background: '#16161E',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              zIndex: 100,
              overflow: 'hidden',
            }}>
              <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', fontWeight: '600', color: '#F8F8FF' }}>Notificações</span>
                {unread > 0 && <span style={{ fontSize: '11px', color: '#8B8B9A' }}>{unread} não lidas</span>}
              </div>
              <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markRead(n.id)}
                    style={{
                      padding: '12px 16px',
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                      cursor: 'pointer',
                      background: n.read ? 'transparent' : 'rgba(139,92,246,0.04)',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = n.read ? 'transparent' : 'rgba(139,92,246,0.04)'}
                  >
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: typeColors[n.type],
                        marginTop: '5px',
                        flexShrink: 0,
                      }} />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '13px', fontWeight: n.read ? '400' : '500', color: '#F8F8FF', marginBottom: '2px' }}>{n.title}</p>
                        <p style={{ fontSize: '12px', color: '#8B8B9A', lineHeight: '1.4' }}>{n.message}</p>
                        <p style={{ fontSize: '11px', color: '#5A5A6A', marginTop: '4px' }}>{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {notifOpen && (
        <div
          onClick={() => setNotifOpen(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 99 }}
        />
      )}
    </header>
  );
}
