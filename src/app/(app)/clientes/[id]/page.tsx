'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import TopBar from '@/components/layout/TopBar';
import { ArrowLeft, Star, Phone, Mail, Calendar, DollarSign, Gift, FileText } from 'lucide-react';

const tabs = ['Resumo', 'Histórico', 'Anamnese', 'Fidelidade'] as const;

const statusConfig = {
  VIP: { label: 'VIP', color: '#F97316', bg: 'rgba(249,115,22,0.12)' },
  frequent: { label: 'Frequente', color: '#8B5CF6', bg: 'rgba(139,92,246,0.12)' },
  regular: { label: 'Regular', color: '#3B82F6', bg: 'rgba(59,130,246,0.12)' },
  inactive: { label: 'Inativa', color: '#EF4444', bg: 'rgba(239,68,68,0.12)' },
};

export default function ClientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { clients, appointments, transactions } = useStore();
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>('Resumo');

  const client = clients.find((c) => c.id === Number(params.id));
  if (!client) return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8B8B9A' }}>
      Cliente não encontrado
    </div>
  );

  const clientAppts = appointments.filter((a) => a.clientId === client.id);
  const clientTrans = transactions.filter((t) => t.client === client.name);
  const cfg = statusConfig[client.status];

  const inputStyle = {
    width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '8px', padding: '9px 12px', color: '#F8F8FF', fontSize: '13px', outline: 'none',
  };

  return (
    <div style={{ flex: 1, overflow: 'auto' }}>
      <TopBar title={client.name} subtitle="Perfil do Cliente" />

      <div style={{ padding: '24px' }}>
        {/* Back + Header */}
        <button
          onClick={() => router.back()}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'transparent', border: 'none', color: '#8B8B9A', cursor: 'pointer', fontSize: '13px', marginBottom: '20px' }}
        >
          <ArrowLeft size={14} /> Voltar
        </button>

        {/* Profile Card */}
        <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '24px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Avatar */}
            <div style={{
              width: '72px', height: '72px',
              background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '24px', fontWeight: '700', color: '#fff',
              boxShadow: '0 0 30px rgba(139,92,246,0.3)',
              flexShrink: 0,
            }}>
              {client.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#F8F8FF' }}>{client.name}</h2>
                <span style={{ fontSize: '11px', fontWeight: '600', color: cfg.color, background: cfg.bg, borderRadius: '6px', padding: '3px 8px' }}>{cfg.label}</span>
                {client.status === 'VIP' && <Star size={14} style={{ color: '#F97316', fill: '#F97316' }} />}
              </div>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: '#8B8B9A' }}>
                  <Phone size={12} /> {client.phone}
                </span>
                {client.email && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: '#8B8B9A' }}>
                    <Mail size={12} /> {client.email}
                  </span>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              {[
                { label: 'Score', value: client.score, icon: Star, color: '#F97316' },
                { label: 'Total Gasto', value: `R$ ${client.totalSpent.toLocaleString('pt-BR')}`, icon: DollarSign, color: '#10B981' },
                { label: 'Agendamentos', value: clientAppts.length, icon: Calendar, color: '#8B5CF6' },
                { label: 'Última Visita', value: client.lastVisit, icon: Calendar, color: '#EC4899' },
              ].map((stat) => (
                <div key={stat.label} style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '18px', fontWeight: '700', color: stat.color }}>{stat.value}</p>
                  <p style={{ fontSize: '11px', color: '#8B8B9A' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: '20px' }}>
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '10px 20px', background: 'transparent', border: 'none',
                borderBottom: activeTab === tab ? '2px solid #8B5CF6' : '2px solid transparent',
                color: activeTab === tab ? '#8B5CF6' : '#8B8B9A',
                fontSize: '13px', fontWeight: activeTab === tab ? '600' : '400',
                cursor: 'pointer', transition: 'all 0.15s',
                marginBottom: '-1px',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'Resumo' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
            {[
              { label: 'Score de Fidelidade', value: `${client.score}/100`, color: '#F97316', desc: 'Baseado em frequência e gasto' },
              { label: 'Total Investido', value: `R$ ${client.totalSpent.toLocaleString('pt-BR')}`, color: '#10B981', desc: 'Desde o cadastro' },
              { label: 'Pontos Acumulados', value: `${client.points ?? 0} pts`, color: '#8B5CF6', desc: 'Programa de fidelidade' },
              { label: 'Cashback Disponível', value: `R$ ${client.cashback ?? 0}`, color: '#EC4899', desc: 'Para usar no próximo atend.' },
              { label: 'Agendamentos', value: clientAppts.length.toString(), color: '#3B82F6', desc: 'Total de atendimentos' },
              { label: 'Ticket Médio', value: `R$ ${clientAppts.length ? Math.round(client.totalSpent / clientAppts.length) : 0}`, color: '#F59E0B', desc: 'Por atendimento' },
            ].map((s) => (
              <div key={s.label} style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '18px' }}>
                <p style={{ fontSize: '11px', color: '#8B8B9A', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</p>
                <p style={{ fontSize: '22px', fontWeight: '700', color: s.color, marginBottom: '4px' }}>{s.value}</p>
                <p style={{ fontSize: '11px', color: '#5A5A6A' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Histórico' && (
          <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {['Data', 'Serviço', 'Profissional', 'Duração', 'Valor', 'Status'].map((h) => (
                    <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: '#8B8B9A', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {clientAppts.length === 0 && (
                  <tr><td colSpan={6} style={{ textAlign: 'center', padding: '32px', color: '#8B8B9A', fontSize: '13px' }}>Nenhum histórico</td></tr>
                )}
                {clientAppts.map((a) => (
                  <tr key={a.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: '#F8F8FF' }}>{a.date}</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: '#F8F8FF' }}>{a.serviceName}</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: '#8B8B9A' }}>{a.professionalName}</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: '#8B8B9A' }}>{a.duration}min</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: '#10B981', fontWeight: '500' }}>R$ {a.price}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{
                        fontSize: '11px', fontWeight: '500',
                        color: a.status === 'confirmed' || a.status === 'completed' ? '#10B981' : a.status === 'pending' ? '#F59E0B' : '#EF4444',
                        background: a.status === 'confirmed' || a.status === 'completed' ? 'rgba(16,185,129,0.1)' : a.status === 'pending' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)',
                        borderRadius: '4px', padding: '2px 8px',
                      }}>
                        {a.status === 'completed' ? 'Concluído' : a.status === 'confirmed' ? 'Confirmado' : a.status === 'pending' ? 'Pendente' : 'Cancelado'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'Anamnese' && (
          <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', padding: '24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              {[
                { label: 'Tipo de Pele', value: client.skinType || 'Não informado', key: 'skinType' },
                { label: 'Alergias', value: client.allergies || 'Nenhuma', key: 'allergies' },
                { label: 'Medicamentos em uso', value: client.medications || 'Nenhum', key: 'medications' },
                { label: 'Queixas Estéticas', value: client.complaints || 'Não informado', key: 'complaints' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</label>
                  <textarea
                    defaultValue={value}
                    rows={3}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>
              ))}
            </div>

            {/* Photo Upload UI */}
            <div style={{ marginTop: '20px' }}>
              <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Fotos de Evolução</label>
              <div style={{
                border: '2px dashed rgba(255,255,255,0.1)', borderRadius: '12px', padding: '40px',
                textAlign: 'center', cursor: 'pointer', transition: 'border-color 0.15s',
              }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(139,92,246,0.4)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
              >
                <FileText size={32} style={{ color: '#8B8B9A', margin: '0 auto 12px' }} />
                <p style={{ color: '#8B8B9A', fontSize: '13px' }}>Clique ou arraste fotos aqui</p>
                <p style={{ color: '#5A5A6A', fontSize: '11px', marginTop: '4px' }}>PNG, JPG até 10MB</p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
              <button style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', border: 'none', borderRadius: '8px', padding: '10px 20px', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                Salvar Anamnese
              </button>
            </div>
          </div>
        )}

        {activeTab === 'Fidelidade' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Points Card */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.1))',
              border: '1px solid rgba(139,92,246,0.3)',
              borderRadius: '16px', padding: '28px',
            }}>
              <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                <div>
                  <p style={{ fontSize: '12px', color: '#8B8B9A', marginBottom: '6px' }}>PONTOS ACUMULADOS</p>
                  <p style={{ fontSize: '40px', fontWeight: '800', background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    {client.points ?? 0}
                  </p>
                  <p style={{ fontSize: '12px', color: '#8B8B9A' }}>pontos disponíveis</p>
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: '#8B8B9A', marginBottom: '6px' }}>CASHBACK DISPONÍVEL</p>
                  <p style={{ fontSize: '40px', fontWeight: '800', color: '#10B981' }}>R$ {client.cashback ?? 0}</p>
                  <p style={{ fontSize: '12px', color: '#8B8B9A' }}>para usar no próximo atend.</p>
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: '#8B8B9A', marginBottom: '6px' }}>SCORE</p>
                  <p style={{ fontSize: '40px', fontWeight: '800', color: '#F97316' }}>{client.score}</p>
                  <p style={{ fontSize: '12px', color: '#8B8B9A' }}>de 100</p>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <p style={{ fontSize: '13px', color: '#F8F8FF', fontWeight: '500' }}>Progresso para próximo nível</p>
                <p style={{ fontSize: '13px', color: '#8B5CF6' }}>{client.score}%</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '4px', height: '6px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${client.score}%`,
                  background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                  borderRadius: '4px',
                  transition: 'width 0.5s ease',
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                <p style={{ fontSize: '11px', color: '#8B8B9A' }}>Regular</p>
                <p style={{ fontSize: '11px', color: '#8B8B9A' }}>Frequente</p>
                <p style={{ fontSize: '11px', color: '#8B8B9A' }}>VIP</p>
              </div>
            </div>

            {/* Transaction History */}
            <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Gift size={16} style={{ color: '#8B5CF6' }} />
                <p style={{ fontSize: '14px', fontWeight: '600', color: '#F8F8FF' }}>Histórico Financeiro</p>
              </div>
              {clientTrans.map((t) => (
                <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <div>
                    <p style={{ fontSize: '13px', color: '#F8F8FF' }}>{t.description || t.category}</p>
                    <p style={{ fontSize: '11px', color: '#8B8B9A' }}>{t.date} · {t.payment}</p>
                  </div>
                  <p style={{ fontSize: '13px', fontWeight: '600', color: t.type === 'entrada' ? '#10B981' : '#EF4444' }}>
                    {t.type === 'entrada' ? '+' : '-'} R$ {t.value}
                  </p>
                </div>
              ))}
              {clientTrans.length === 0 && (
                <p style={{ color: '#8B8B9A', fontSize: '13px', textAlign: 'center', padding: '20px' }}>Nenhuma transação</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
