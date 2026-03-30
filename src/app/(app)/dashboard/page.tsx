'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import TopBar from '@/components/layout/TopBar';
import {
  LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  DollarSign, Calendar, Users, TrendingUp, Plus, ArrowUpRight, ArrowDownRight, Clock,
} from 'lucide-react';

const revenueData = [
  { day: 'Seg', value: 620 },
  { day: 'Ter', value: 890 },
  { day: 'Qua', value: 450 },
  { day: 'Qui', value: 1100 },
  { day: 'Sex', value: 750 },
  { day: 'Sab', value: 1280 },
  { day: 'Dom', value: 330 },
];

const serviceColors = ['#8B5CF6', '#EC4899', '#F97316', '#10B981', '#3B82F6'];

export default function DashboardPage() {
  const { appointments, transactions, clients, services } = useStore();
  const [showModal, setShowModal] = useState(false);

  const today = '2026-03-30';
  const todayAppts = appointments.filter((a) => a.date === today);
  const todayRevenue = transactions.filter((t) => t.date === today && t.type === 'entrada').reduce((s, t) => s + t.value, 0);
  const monthRevenue = transactions.filter((t) => t.type === 'entrada').reduce((s, t) => s + t.value, 0);
  const monthClients = clients.filter((c) => c.lastVisit >= '2026-03-01').length;

  const servicePieData = services.map((s) => ({
    name: s.name,
    value: appointments.filter((a) => a.serviceId === s.id).length,
    color: s.color,
  })).filter((d) => d.value > 0);

  const statusColor = (status: string) => {
    if (status === 'confirmed') return '#10B981';
    if (status === 'pending') return '#F59E0B';
    if (status === 'cancelled') return '#EF4444';
    return '#8B8B9A';
  };

  const statusLabel = (status: string) => {
    if (status === 'confirmed') return 'Confirmado';
    if (status === 'pending') return 'Pendente';
    if (status === 'cancelled') return 'Cancelado';
    return status;
  };

  const inactiveClients = clients.filter((c) => c.status === 'inactive');

  return (
    <div style={{ flex: 1, overflow: 'auto' }}>
      <TopBar title="Dashboard" subtitle={`Segunda-feira, 30 de Março de 2026`} />

      <div style={{ padding: '24px', maxWidth: '1400px' }}>
        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          {[
            { label: 'Caixa do Dia', value: `R$ ${todayRevenue.toFixed(0)}`, icon: DollarSign, trend: '+12%', up: true, color: '#10B981' },
            { label: 'Agendamentos Hoje', value: `${todayAppts.length}`, icon: Calendar, trend: `${todayAppts.filter(a=>a.status==='confirmed').length} confirmados`, up: true, color: '#8B5CF6' },
            { label: 'Clientes do Mês', value: `${monthClients}`, icon: Users, trend: '+3 novos', up: true, color: '#EC4899' },
            { label: 'Faturamento Mensal', value: `R$ ${monthRevenue.toLocaleString('pt-BR')}`, icon: TrendingUp, trend: '+8%', up: true, color: '#F97316' },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="card-hover"
              style={{
                background: '#16161E',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '16px',
                padding: '20px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <p style={{ fontSize: '12px', color: '#8B8B9A', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{kpi.label}</p>
                <div style={{
                  width: '36px', height: '36px',
                  background: `${kpi.color}20`,
                  borderRadius: '10px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <kpi.icon size={16} style={{ color: kpi.color }} />
                </div>
              </div>
              <p style={{ fontSize: '26px', fontWeight: '700', color: '#F8F8FF', marginBottom: '8px' }}>{kpi.value}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                {kpi.up ? <ArrowUpRight size={14} style={{ color: '#10B981' }} /> : <ArrowDownRight size={14} style={{ color: '#EF4444' }} />}
                <span style={{ fontSize: '12px', color: kpi.up ? '#10B981' : '#EF4444' }}>{kpi.trend}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '16px', marginBottom: '24px' }}>
          {/* Revenue Chart */}
          <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#F8F8FF', marginBottom: '4px' }}>Receita — Últimos 7 dias</h3>
            <p style={{ fontSize: '12px', color: '#8B8B9A', marginBottom: '20px' }}>Faturamento diário</p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" tick={{ fill: '#8B8B9A', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#8B8B9A', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `R$${v}`} />
                <Tooltip
                  contentStyle={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#F8F8FF' }}
                  formatter={(v) => [`R$ ${v}`, 'Receita']}
                />
                <Line type="monotone" dataKey="value" stroke="#8B5CF6" strokeWidth={2} dot={{ fill: '#8B5CF6', r: 4 }} activeDot={{ r: 6, fill: '#EC4899' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#F8F8FF', marginBottom: '4px' }}>Serviços</h3>
            <p style={{ fontSize: '12px', color: '#8B8B9A', marginBottom: '12px' }}>Por volume</p>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={servicePieData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" paddingAngle={3}>
                  {servicePieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#F8F8FF' }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '8px' }}>
              {servicePieData.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: s.color, flexShrink: 0 }} />
                  <span style={{ fontSize: '12px', color: '#8B8B9A', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name}</span>
                  <span style={{ fontSize: '12px', color: '#F8F8FF', fontWeight: '500' }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '16px' }}>
          {/* Timeline */}
          <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#F8F8FF', marginBottom: '2px' }}>Agenda de Hoje</h3>
                <p style={{ fontSize: '12px', color: '#8B8B9A' }}>{todayAppts.length} agendamentos</p>
              </div>
              <button
                onClick={() => setShowModal(true)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                  border: 'none', borderRadius: '8px',
                  padding: '8px 14px', color: '#fff', fontSize: '12px', fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                <Plus size={14} /> Novo
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {todayAppts.map((appt) => (
                <div key={appt.id} style={{
                  display: 'flex', alignItems: 'center', gap: '14px',
                  padding: '12px 14px',
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid ${appt.color}30`,
                  borderLeft: `3px solid ${appt.color}`,
                  borderRadius: '10px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', minWidth: '48px' }}>
                    <Clock size={12} style={{ color: '#8B8B9A' }} />
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#F8F8FF' }}>{appt.time}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '13px', fontWeight: '500', color: '#F8F8FF' }}>{appt.clientName}</p>
                    <p style={{ fontSize: '11px', color: '#8B8B9A' }}>{appt.serviceName} · {appt.duration}min · {appt.professionalName}</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#F8F8FF' }}>R$ {appt.price}</span>
                    <span style={{
                      fontSize: '10px', fontWeight: '500',
                      color: statusColor(appt.status),
                      background: `${statusColor(appt.status)}20`,
                      borderRadius: '4px', padding: '2px 6px',
                    }}>
                      {statusLabel(appt.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts & Quick Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Quick Actions */}
            <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#F8F8FF', marginBottom: '14px' }}>Ações Rápidas</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  { label: 'Novo Agendamento', color: '#8B5CF6', href: '/agenda' },
                  { label: 'Registrar Entrada', color: '#10B981', href: '/financeiro' },
                  { label: 'Novo Cliente', color: '#EC4899', href: '/clientes' },
                ].map((action) => (
                  <a
                    key={action.label}
                    href={action.href}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      padding: '10px 12px',
                      background: `${action.color}10`,
                      border: `1px solid ${action.color}30`,
                      borderRadius: '8px',
                      color: action.color,
                      fontSize: '13px',
                      fontWeight: '500',
                      textDecoration: 'none',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = `${action.color}20`}
                    onMouseLeave={(e) => e.currentTarget.style.background = `${action.color}10`}
                  >
                    <Plus size={14} />
                    {action.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Alerts */}
            {inactiveClients.length > 0 && (
              <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#F8F8FF', marginBottom: '14px' }}>Alertas</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {inactiveClients.map((c) => (
                    <div key={c.id} style={{
                      padding: '10px 12px',
                      background: 'rgba(245,158,11,0.08)',
                      border: '1px solid rgba(245,158,11,0.2)',
                      borderRadius: '8px',
                    }}>
                      <p style={{ fontSize: '12px', fontWeight: '500', color: '#F59E0B', marginBottom: '2px' }}>{c.name} inativa</p>
                      <p style={{ fontSize: '11px', color: '#8B8B9A' }}>Última visita: {c.lastVisit}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* New Appointment Modal placeholder */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 200,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#16161E', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px', padding: '28px', width: '400px',
            }}
          >
            <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#F8F8FF', marginBottom: '4px' }}>Novo Agendamento</h2>
            <p style={{ fontSize: '13px', color: '#8B8B9A', marginBottom: '20px' }}>Acesse a Agenda para criar agendamentos completos.</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowModal(false)} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '8px 16px', color: '#8B8B9A', cursor: 'pointer', fontSize: '13px' }}>Fechar</button>
              <a href="/agenda" style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', borderRadius: '8px', padding: '8px 16px', color: '#fff', fontSize: '13px', fontWeight: '600', textDecoration: 'none' }}>Ir para Agenda</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
