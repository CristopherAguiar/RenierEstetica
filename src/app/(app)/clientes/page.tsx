'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import TopBar from '@/components/layout/TopBar';
import { Search, Plus, Star, Phone, TrendingUp, X, Users } from 'lucide-react';

const statusConfig = {
  VIP: { label: 'VIP', color: '#F97316', bg: 'rgba(249,115,22,0.12)' },
  frequent: { label: 'Frequente', color: '#8B5CF6', bg: 'rgba(139,92,246,0.12)' },
  regular: { label: 'Regular', color: '#3B82F6', bg: 'rgba(59,130,246,0.12)' },
  inactive: { label: 'Inativa', color: '#EF4444', bg: 'rgba(239,68,68,0.12)' },
};

export default function ClientesPage() {
  const { clients, addClient } = useStore();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [newClient, setNewClient] = useState({ name: '', phone: '', email: '', skinType: '', allergies: '', complaints: '' });

  const filtered = clients.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search);
    const matchStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  function handleAdd() {
    if (!newClient.name) return;
    addClient({
      name: newClient.name, phone: newClient.phone, email: newClient.email,
      score: 50, totalSpent: 0, lastVisit: '2026-03-30', status: 'regular',
      avatar: null, points: 0, cashback: 0,
      skinType: newClient.skinType, allergies: newClient.allergies, complaints: newClient.complaints,
    });
    setShowModal(false);
    setNewClient({ name: '', phone: '', email: '', skinType: '', allergies: '', complaints: '' });
  }

  return (
    <div style={{ flex: 1, overflow: 'auto' }}>
      <TopBar title="Clientes" subtitle={`${clients.length} clientes cadastrados`} />

      <div style={{ padding: '24px' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '14px', marginBottom: '24px' }}>
          {[
            { label: 'Total', value: clients.length, color: '#8B5CF6' },
            { label: 'VIP', value: clients.filter(c => c.status === 'VIP').length, color: '#F97316' },
            { label: 'Frequentes', value: clients.filter(c => c.status === 'frequent').length, color: '#8B5CF6' },
            { label: 'Inativas', value: clients.filter(c => c.status === 'inactive').length, color: '#EF4444' },
          ].map((s) => (
            <div key={s.label} style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '16px' }}>
              <p style={{ fontSize: '11px', color: '#8B8B9A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>{s.label}</p>
              <p style={{ fontSize: '24px', fontWeight: '700', color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: '#16161E', border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '10px', padding: '8px 14px', flex: 1, minWidth: '200px',
          }}>
            <Search size={14} style={{ color: '#8B8B9A' }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nome ou telefone..."
              style={{ background: 'transparent', border: 'none', outline: 'none', color: '#F8F8FF', fontSize: '13px', width: '100%' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {(['all', 'VIP', 'frequent', 'regular', 'inactive'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                style={{
                  background: filterStatus === status ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.03)',
                  border: filterStatus === status ? '1px solid rgba(139,92,246,0.4)' : '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '8px', padding: '7px 14px',
                  color: filterStatus === status ? '#8B5CF6' : '#8B8B9A',
                  fontSize: '12px', fontWeight: '500', cursor: 'pointer',
                }}
              >
                {status === 'all' ? 'Todos' : status === 'frequent' ? 'Frequentes' : status === 'inactive' ? 'Inativas' : status === 'regular' ? 'Regular' : 'VIP'}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowModal(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
              border: 'none', borderRadius: '10px', padding: '8px 16px',
              color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
            }}
          >
            <Plus size={14} /> Novo Cliente
          </button>
        </div>

        {/* Client List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#8B8B9A' }}>
              <Users size={40} style={{ margin: '0 auto 12px', opacity: 0.4 }} />
              <p>Nenhum cliente encontrado</p>
            </div>
          )}
          {filtered.map((client) => {
            const cfg = statusConfig[client.status];
            return (
              <Link
                key={client.id}
                href={`/clientes/${client.id}`}
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="card-hover"
                  style={{
                    background: '#16161E',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '12px',
                    padding: '16px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    cursor: 'pointer',
                  }}
                >
                  {/* Avatar */}
                  <div style={{
                    width: '44px', height: '44px', flexShrink: 0,
                    background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '16px', fontWeight: '600', color: '#fff',
                  }}>
                    {client.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <p style={{ fontSize: '14px', fontWeight: '600', color: '#F8F8FF' }}>{client.name}</p>
                      <span style={{
                        fontSize: '10px', fontWeight: '600',
                        color: cfg.color, background: cfg.bg,
                        borderRadius: '4px', padding: '2px 6px',
                      }}>
                        {cfg.label}
                      </span>
                      {client.status === 'VIP' && <Star size={12} style={{ color: '#F97316', fill: '#F97316' }} />}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Phone size={11} style={{ color: '#8B8B9A' }} />
                      <p style={{ fontSize: '12px', color: '#8B8B9A' }}>{client.phone}</p>
                    </div>
                  </div>

                  {/* Score */}
                  <div style={{ textAlign: 'center', minWidth: '60px' }}>
                    <div style={{
                      fontSize: '20px', fontWeight: '700',
                      background: `linear-gradient(135deg, ${client.score >= 80 ? '#10B981' : client.score >= 60 ? '#F59E0B' : '#EF4444'}, ${client.score >= 80 ? '#8B5CF6' : '#F97316'})`,
                      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    }}>
                      {client.score}
                    </div>
                    <p style={{ fontSize: '10px', color: '#8B8B9A' }}>Score</p>
                  </div>

                  {/* Stats */}
                  <div style={{ display: 'flex', gap: '24px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '13px', fontWeight: '600', color: '#F8F8FF' }}>R$ {client.totalSpent.toLocaleString('pt-BR')}</p>
                      <p style={{ fontSize: '11px', color: '#8B8B9A' }}>Total gasto</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '13px', fontWeight: '600', color: '#F8F8FF' }}>{client.lastVisit}</p>
                      <p style={{ fontSize: '11px', color: '#8B8B9A' }}>Última visita</p>
                    </div>
                  </div>

                  {/* Trend */}
                  <TrendingUp size={16} style={{ color: '#8B8B9A', flexShrink: 0 }} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* New Client Modal */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '28px', width: '440px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#F8F8FF' }}>Novo Cliente</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'transparent', border: 'none', color: '#8B8B9A', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Nome *', key: 'name', placeholder: 'Nome completo' },
                { label: 'Telefone', key: 'phone', placeholder: '(11) 99999-9999' },
                { label: 'Email', key: 'email', placeholder: 'email@exemplo.com' },
                { label: 'Tipo de Pele', key: 'skinType', placeholder: 'Oleosa, Seca, Mista...' },
                { label: 'Alergias', key: 'allergies', placeholder: 'Nenhuma...' },
                { label: 'Queixas Estéticas', key: 'complaints', placeholder: 'Descreva as queixas...' },
              ].map(({ label, key, placeholder }) => (
                <div key={key}>
                  <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '5px' }}>{label}</label>
                  <input
                    value={(newClient as Record<string, string>)[key]}
                    onChange={(e) => setNewClient({ ...newClient, [key]: e.target.value })}
                    placeholder={placeholder}
                    style={{ width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '9px 12px', color: '#F8F8FF', fontSize: '13px', outline: 'none' }}
                  />
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button onClick={() => setShowModal(false)} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '9px 16px', color: '#8B8B9A', fontSize: '13px', cursor: 'pointer' }}>Cancelar</button>
              <button onClick={handleAdd} style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>Salvar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
