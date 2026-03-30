'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import TopBar from '@/components/layout/TopBar';
import { Zap, MessageSquare, Mail, Bell, Plus, X, ToggleLeft, ToggleRight, Send } from 'lucide-react';

const channelIcons: Record<string, React.ReactNode> = {
  whatsapp: <span style={{ fontSize: '14px' }}>💬</span>,
  email: <Mail size={14} />,
  sms: <MessageSquare size={14} />,
};

const typeLabels: Record<string, string> = {
  confirmation: 'Confirmação',
  reminder: 'Lembrete',
  post_service: 'Pós-Atendimento',
  inactive: 'Reativação',
  birthday: 'Aniversário',
  campaign: 'Campanha',
};

const typeColors: Record<string, string> = {
  confirmation: '#10B981',
  reminder: '#3B82F6',
  post_service: '#8B5CF6',
  inactive: '#F59E0B',
  birthday: '#EC4899',
  campaign: '#F97316',
};

const variables = ['{nome}', '{data}', '{hora}', '{servico}', '{retorno}', '{dias}'];

export default function AutomacoesPage() {
  const { automationTemplates, clients } = useStore();
  const [templates, setTemplates] = useState(automationTemplates);
  const [activeTemplate, setActiveTemplate] = useState(templates[0]);
  const [showNewCampaign, setShowNewCampaign] = useState(false);
  const [newCampaign, setNewCampaign] = useState({ name: '', target: 'inativos', message: '' });
  const [showPreview, setShowPreview] = useState(false);

  function toggleTemplate(id: number) {
    setTemplates((prev) => prev.map((t) => t.id === id ? { ...t, active: !t.active } : t));
  }

  function insertVariable(variable: string) {
    const el = document.getElementById('templateMsg') as HTMLTextAreaElement;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const msg = activeTemplate.message;
    const newMsg = msg.substring(0, start) + variable + msg.substring(end);
    setActiveTemplate({ ...activeTemplate, message: newMsg });
  }

  const previewMessage = activeTemplate.message
    .replace('{nome}', 'Ana Silva')
    .replace('{data}', '30/03/2026')
    .replace('{hora}', '10:00')
    .replace('{servico}', 'Limpeza de Pele')
    .replace('{retorno}', '15 dias')
    .replace('{dias}', '30');

  const campaigns = [
    { id: 1, name: 'Clientes Inativas (48+ dias)', target: `${clients.filter(c => c.status === 'inactive').length} clientes`, color: '#F59E0B', icon: '😴' },
    { id: 2, name: 'Alto Ticket (R$2000+)', target: `${clients.filter(c => c.totalSpent >= 2000).length} clientes`, color: '#8B5CF6', icon: '💎' },
    { id: 3, name: 'Aniversariantes do Mês', target: '2 clientes', color: '#EC4899', icon: '🎂' },
  ];

  return (
    <div style={{ flex: 1, overflow: 'auto' }}>
      <TopBar title="Automações" subtitle="Mensagens automáticas e campanhas" />

      <div style={{ padding: '24px', display: 'grid', gridTemplateColumns: '280px 1fr', gap: '20px' }}>
        {/* Templates List */}
        <div>
          <p style={{ fontSize: '11px', fontWeight: '600', color: '#8B8B9A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>Templates</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {templates.map((t) => (
              <div
                key={t.id}
                onClick={() => setActiveTemplate(t)}
                style={{
                  background: activeTemplate.id === t.id ? 'rgba(139,92,246,0.1)' : '#16161E',
                  border: `1px solid ${activeTemplate.id === t.id ? 'rgba(139,92,246,0.4)' : 'rgba(255,255,255,0.06)'}`,
                  borderRadius: '10px', padding: '12px 14px',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <p style={{ fontSize: '13px', fontWeight: '500', color: '#F8F8FF' }}>{t.name}</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleTemplate(t.id); }}
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: t.active ? '#10B981' : '#8B8B9A' }}
                  >
                    {t.active ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                  </button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{
                    fontSize: '10px', fontWeight: '500',
                    color: typeColors[t.type],
                    background: `${typeColors[t.type]}15`,
                    borderRadius: '4px', padding: '2px 6px',
                  }}>
                    {typeLabels[t.type]}
                  </span>
                  <span style={{ color: '#8B8B9A', fontSize: '12px' }}>{channelIcons[t.channel]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Editor */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Template Editor */}
          <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#F8F8FF', marginBottom: '2px' }}>{activeTemplate.name}</h3>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', color: typeColors[activeTemplate.type], background: `${typeColors[activeTemplate.type]}15`, borderRadius: '4px', padding: '2px 7px' }}>
                    {typeLabels[activeTemplate.type]}
                  </span>
                  <span style={{ fontSize: '12px', color: '#8B8B9A' }}>via {activeTemplate.channel}</span>
                  {activeTemplate.triggerDays && (
                    <span style={{ fontSize: '11px', color: '#8B8B9A' }}>· dispara após {activeTemplate.triggerDays} dia(s)</span>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setShowPreview(!showPreview)}
                  style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: '8px', padding: '7px 12px', color: '#3B82F6', fontSize: '12px', fontWeight: '500', cursor: 'pointer' }}
                >
                  <Bell size={12} /> Preview
                </button>
                <button style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', border: 'none', borderRadius: '8px', padding: '7px 14px', color: '#fff', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
                  Salvar
                </button>
              </div>
            </div>

            {/* Variables */}
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontSize: '11px', color: '#8B8B9A', marginBottom: '6px' }}>Variáveis disponíveis — clique para inserir:</p>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {variables.map((v) => (
                  <button
                    key={v}
                    onClick={() => insertVariable(v)}
                    style={{
                      background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)',
                      borderRadius: '6px', padding: '4px 10px',
                      color: '#8B5CF6', fontSize: '12px', cursor: 'pointer',
                      fontFamily: 'monospace',
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              id="templateMsg"
              value={activeTemplate.message}
              onChange={(e) => setActiveTemplate({ ...activeTemplate, message: e.target.value })}
              rows={6}
              style={{
                width: '100%', background: '#111118',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '10px', padding: '14px',
                color: '#F8F8FF', fontSize: '13px', lineHeight: '1.6',
                outline: 'none', resize: 'vertical',
              }}
            />

            {/* Preview */}
            {showPreview && (
              <div style={{ marginTop: '14px', background: '#0A0A0F', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', padding: '16px' }}>
                <p style={{ fontSize: '11px', color: '#8B8B9A', marginBottom: '8px' }}>PRÉVIA — como vai aparecer para a cliente:</p>
                <div style={{ background: '#25D366', borderRadius: '12px 12px 12px 0', padding: '12px 16px', maxWidth: '320px' }}>
                  <p style={{ fontSize: '13px', color: '#fff', lineHeight: '1.5' }}>{previewMessage}</p>
                </div>
              </div>
            )}
          </div>

          {/* Automation Rules */}
          <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', padding: '20px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#F8F8FF', marginBottom: '16px' }}>Regras Automáticas</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { label: 'Cliente sem retorno há 30 dias', desc: 'Envia mensagem de reativação automaticamente', active: true, color: '#F59E0B' },
                { label: 'Feedback pós-atendimento', desc: 'Mensagem 24h após o serviço pedindo avaliação', active: true, color: '#8B5CF6' },
                { label: 'Lembrete de agendamento', desc: 'Notificação 24h antes do horário marcado', active: true, color: '#3B82F6' },
                { label: 'Parabéns no aniversário', desc: 'Mensagem com oferta no dia do aniversário', active: false, color: '#EC4899' },
              ].map((rule, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '10px' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: rule.active ? rule.color : '#8B8B9A', flexShrink: 0 }} />
                    <div>
                      <p style={{ fontSize: '13px', fontWeight: '500', color: '#F8F8FF' }}>{rule.label}</p>
                      <p style={{ fontSize: '11px', color: '#8B8B9A' }}>{rule.desc}</p>
                    </div>
                  </div>
                  <div style={{ color: rule.active ? '#10B981' : '#8B8B9A' }}>
                    {rule.active ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Campaigns */}
          <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#F8F8FF' }}>Campanhas</h3>
              <button
                onClick={() => setShowNewCampaign(true)}
                style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '8px', padding: '7px 12px', color: '#8B5CF6', fontSize: '12px', fontWeight: '500', cursor: 'pointer' }}
              >
                <Plus size={12} /> Nova Campanha
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {campaigns.map((c) => (
                <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px', background: `${c.color}08`, border: `1px solid ${c.color}25`, borderRadius: '10px' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <span style={{ fontSize: '20px' }}>{c.icon}</span>
                    <div>
                      <p style={{ fontSize: '13px', fontWeight: '500', color: '#F8F8FF' }}>{c.name}</p>
                      <p style={{ fontSize: '11px', color: '#8B8B9A' }}>{c.target}</p>
                    </div>
                  </div>
                  <button style={{ display: 'flex', alignItems: 'center', gap: '5px', background: `${c.color}15`, border: `1px solid ${c.color}30`, borderRadius: '7px', padding: '6px 12px', color: c.color, fontSize: '12px', fontWeight: '500', cursor: 'pointer' }}>
                    <Send size={11} /> Enviar
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* New Campaign Modal */}
      {showNewCampaign && (
        <div onClick={() => setShowNewCampaign(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '28px', width: '440px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#F8F8FF' }}>Nova Campanha</h2>
              <button onClick={() => setShowNewCampaign(false)} style={{ background: 'transparent', border: 'none', color: '#8B8B9A', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '5px' }}>Nome da Campanha</label>
                <input value={newCampaign.name} onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })} placeholder="Ex: Promoção Março" style={{ width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '9px 12px', color: '#F8F8FF', fontSize: '13px', outline: 'none' }} />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '5px' }}>Público-alvo</label>
                <select value={newCampaign.target} onChange={(e) => setNewCampaign({ ...newCampaign, target: e.target.value })} style={{ width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '9px 12px', color: '#F8F8FF', fontSize: '13px', outline: 'none' }}>
                  <option value="inativos">Clientes Inativas</option>
                  <option value="vip">Clientes VIP</option>
                  <option value="alto_ticket">Alto Ticket (R$2000+)</option>
                  <option value="aniversariantes">Aniversariantes do Mês</option>
                  <option value="todos">Todos os Clientes</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '5px' }}>Mensagem</label>
                <textarea value={newCampaign.message} onChange={(e) => setNewCampaign({ ...newCampaign, message: e.target.value })} rows={4} placeholder="Olá {nome}! ..." style={{ width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '9px 12px', color: '#F8F8FF', fontSize: '13px', outline: 'none', resize: 'vertical' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button onClick={() => setShowNewCampaign(false)} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '9px 16px', color: '#8B8B9A', fontSize: '13px', cursor: 'pointer' }}>Cancelar</button>
              <button style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>Criar Campanha</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
