'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import TopBar from '@/components/layout/TopBar';
import { Building2, Users, Scissors, UserCheck, Plug, Gift, Save, Plus, Trash2 } from 'lucide-react';

const tabs = ['Clínica', 'Usuários', 'Serviços', 'Profissionais', 'Integrações', 'Fidelidade'] as const;

const tabIcons = { 'Clínica': Building2, 'Usuários': Users, 'Serviços': Scissors, 'Profissionais': UserCheck, 'Integrações': Plug, 'Fidelidade': Gift };

const inputStyle = {
  width: '100%', background: '#111118',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '8px', padding: '9px 12px',
  color: '#F8F8FF', fontSize: '13px', outline: 'none',
};

export default function ConfiguracoesPage() {
  const { services, professionals } = useStore();
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>('Clínica');

  return (
    <div style={{ flex: 1, overflow: 'auto' }}>
      <TopBar title="Configurações" subtitle="Gerencie seu sistema" />

      <div style={{ padding: '24px' }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '6px', flexWrap: 'wrap' }}>
          {tabs.map((tab) => {
            const Icon = tabIcons[tab];
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '8px 14px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                  background: activeTab === tab ? 'rgba(139,92,246,0.2)' : 'transparent',
                  color: activeTab === tab ? '#8B5CF6' : '#8B8B9A',
                  fontSize: '13px', fontWeight: activeTab === tab ? '600' : '400',
                  transition: 'all 0.15s',
                }}
              >
                <Icon size={14} />
                {tab}
              </button>
            );
          })}
        </div>

        {/* Clínica */}
        {activeTab === 'Clínica' && (
          <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', padding: '24px', maxWidth: '600px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#F8F8FF', marginBottom: '20px' }}>Perfil da Clínica</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { label: 'Nome da Clínica', value: 'Renier Estética' },
                { label: 'CNPJ', value: '12.345.678/0001-90' },
                { label: 'Telefone', value: '(11) 3333-4444' },
                { label: 'Email', value: 'contato@renier.com' },
                { label: 'Endereço', value: 'Rua das Flores, 123 - São Paulo/SP' },
                { label: 'Instagram', value: '@renierestetica' },
                { label: 'WhatsApp Business', value: '(11) 99999-0000' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '5px' }}>{label}</label>
                  <input defaultValue={value} style={inputStyle} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '5px' }}>Horário de Funcionamento</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <input defaultValue="08:00" type="time" style={inputStyle} />
                  <input defaultValue="20:00" type="time" style={inputStyle} />
                </div>
              </div>
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', border: 'none', borderRadius: '8px', padding: '10px 18px', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer', marginTop: '20px' }}>
              <Save size={14} /> Salvar Alterações
            </button>
          </div>
        )}

        {/* Usuários */}
        {activeTab === 'Usuários' && (
          <div style={{ maxWidth: '700px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#F8F8FF' }}>Usuários do Sistema</h3>
              <button style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', border: 'none', borderRadius: '8px', padding: '8px 14px', color: '#fff', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
                <Plus size={12} /> Novo Usuário
              </button>
            </div>
            {[
              { name: 'Admin Renier', email: 'admin@renier.com', role: 'admin', active: true },
              { name: 'Recepcionista', email: 'atend@renier.com', role: 'attendant', active: true },
            ].map((user, i) => (
              <div key={i} style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '16px 20px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '600', color: '#fff' }}>
                    {user.name[0]}
                  </div>
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: '500', color: '#F8F8FF' }}>{user.name}</p>
                    <p style={{ fontSize: '12px', color: '#8B8B9A' }}>{user.email}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{
                    fontSize: '11px', fontWeight: '500',
                    color: user.role === 'admin' ? '#F97316' : '#8B5CF6',
                    background: user.role === 'admin' ? 'rgba(249,115,22,0.1)' : 'rgba(139,92,246,0.1)',
                    borderRadius: '4px', padding: '3px 8px',
                  }}>
                    {user.role === 'admin' ? 'Admin' : 'Atendente'}
                  </span>
                  <span style={{ fontSize: '11px', color: '#10B981', background: 'rgba(16,185,129,0.1)', borderRadius: '4px', padding: '3px 8px' }}>Ativo</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Serviços */}
        {activeTab === 'Serviços' && (
          <div style={{ maxWidth: '750px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#F8F8FF' }}>Serviços Cadastrados</h3>
              <button style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', border: 'none', borderRadius: '8px', padding: '8px 14px', color: '#fff', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
                <Plus size={12} /> Novo Serviço
              </button>
            </div>
            {services.map((s) => (
              <div key={s.id} style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '16px 20px', marginBottom: '10px' }}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: s.color, flexShrink: 0 }} />
                  <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '12px', alignItems: 'center' }}>
                    <input defaultValue={s.name} style={{ ...inputStyle, margin: 0 }} />
                    <input defaultValue={`${s.duration}`} type="number" style={{ ...inputStyle, margin: 0 }} placeholder="Duração (min)" />
                    <input defaultValue={`${s.price}`} type="number" style={{ ...inputStyle, margin: 0 }} placeholder="Preço (R$)" />
                  </div>
                  <button style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '6px', padding: '7px', color: '#EF4444', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Profissionais */}
        {activeTab === 'Profissionais' && (
          <div style={{ maxWidth: '700px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#F8F8FF' }}>Profissionais</h3>
              <button style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', border: 'none', borderRadius: '8px', padding: '8px 14px', color: '#fff', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
                <Plus size={12} /> Novo Profissional
              </button>
            </div>
            {professionals.map((p) => (
              <div key={p.id} style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '16px 20px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <div style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: '600', color: '#fff' }}>
                    {p.name[0]}
                  </div>
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: '600', color: '#F8F8FF' }}>{p.name}</p>
                    <p style={{ fontSize: '12px', color: '#8B8B9A' }}>{p.role} · {p.specialty}</p>
                  </div>
                </div>
                <span style={{ fontSize: '11px', color: '#10B981', background: 'rgba(16,185,129,0.1)', borderRadius: '4px', padding: '3px 8px' }}>Ativo</span>
              </div>
            ))}
          </div>
        )}

        {/* Integrações */}
        {activeTab === 'Integrações' && (
          <div style={{ maxWidth: '650px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { name: 'Google Calendar', desc: 'Sincronize agendamentos com o Google Calendar', connected: false, color: '#4285F4', icon: '📅' },
              { name: 'WhatsApp Business API', desc: 'Envie mensagens automáticas via WhatsApp', connected: true, color: '#25D366', icon: '💬' },
              { name: 'Email SMTP', desc: 'Configure seu servidor de email para notificações', connected: false, color: '#EC4899', icon: '📧' },
              { name: 'Mercado Pago', desc: 'Receba pagamentos via link ou QR Code', connected: false, color: '#00B1EA', icon: '💳' },
            ].map((int) => (
              <div key={int.name} style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '18px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <span style={{ fontSize: '24px' }}>{int.icon}</span>
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: '600', color: '#F8F8FF', marginBottom: '2px' }}>{int.name}</p>
                    <p style={{ fontSize: '12px', color: '#8B8B9A' }}>{int.desc}</p>
                  </div>
                </div>
                <button style={{
                  background: int.connected ? 'rgba(239,68,68,0.1)' : `${int.color}15`,
                  border: `1px solid ${int.connected ? 'rgba(239,68,68,0.3)' : `${int.color}30`}`,
                  borderRadius: '8px', padding: '7px 14px',
                  color: int.connected ? '#EF4444' : int.color,
                  fontSize: '12px', fontWeight: '500', cursor: 'pointer',
                }}>
                  {int.connected ? 'Desconectar' : 'Conectar'}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Fidelidade */}
        {activeTab === 'Fidelidade' && (
          <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', padding: '24px', maxWidth: '600px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#F8F8FF', marginBottom: '20px' }}>Programa de Fidelidade</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { label: 'Pontos por R$ gasto', value: '10', desc: 'A cada R$ 1 gasto, quantos pontos ganhar' },
                { label: 'Cashback por pontos (%)', value: '1.5', desc: 'Percentual de cashback sobre os pontos' },
                { label: 'Validade dos pontos (dias)', value: '365', desc: 'Após quantos dias os pontos expiram' },
                { label: 'Score mínimo VIP', value: '85', desc: 'Score necessário para ser VIP' },
                { label: 'Score mínimo Frequente', value: '70', desc: 'Score necessário para ser Frequente' },
              ].map(({ label, value, desc }) => (
                <div key={label}>
                  <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '5px' }}>{label}</label>
                  <input defaultValue={value} type="number" style={inputStyle} />
                  <p style={{ fontSize: '11px', color: '#5A5A6A', marginTop: '3px' }}>{desc}</p>
                </div>
              ))}
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', border: 'none', borderRadius: '8px', padding: '10px 18px', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer', marginTop: '20px' }}>
              <Save size={14} /> Salvar Configurações
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
