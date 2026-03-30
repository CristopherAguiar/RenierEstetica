'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import TopBar from '@/components/layout/TopBar';
import { Plus, Download, TrendingUp, TrendingDown, DollarSign, BarChart3, X } from 'lucide-react';

const paymentMethods = ['PIX', 'Cartão', 'Dinheiro', 'Transferência', 'Débito'];
const categories = ['Serviço', 'Produto', 'Aluguel', 'Salário', 'Marketing', 'Outros'];

export default function FinanceiroPage() {
  const { transactions, addTransaction } = useStore();
  const [filter, setFilter] = useState<'all' | 'entrada' | 'saída'>('all');
  const [showModal, setShowModal] = useState(false);
  const [newTx, setNewTx] = useState({ type: 'entrada' as 'entrada' | 'saída', category: 'Serviço', value: '', client: '', payment: 'PIX', description: '', date: '2026-03-30' });

  const filtered = transactions.filter((t) => filter === 'all' || t.type === filter);

  const totalIn = transactions.filter(t => t.type === 'entrada').reduce((s, t) => s + t.value, 0);
  const totalOut = transactions.filter(t => t.type === 'saída').reduce((s, t) => s + t.value, 0);
  const netProfit = totalIn - totalOut;
  const avgTicket = transactions.filter(t => t.type === 'entrada').length
    ? Math.round(totalIn / transactions.filter(t => t.type === 'entrada').length)
    : 0;

  // Category breakdown
  const catMap: Record<string, number> = {};
  transactions.filter(t => t.type === 'entrada').forEach(t => {
    catMap[t.category] = (catMap[t.category] || 0) + t.value;
  });

  function handleAdd() {
    if (!newTx.value) return;
    addTransaction({
      date: newTx.date,
      type: newTx.type,
      category: newTx.category,
      value: Number(newTx.value),
      client: newTx.client || null,
      payment: newTx.payment,
      description: newTx.description,
    });
    setShowModal(false);
    setNewTx({ type: 'entrada', category: 'Serviço', value: '', client: '', payment: 'PIX', description: '', date: '2026-03-30' });
  }

  return (
    <div style={{ flex: 1, overflow: 'auto' }}>
      <TopBar title="Financeiro" subtitle="Controle de caixa e relatórios" />

      <div style={{ padding: '24px' }}>
        {/* KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '24px' }}>
          {[
            { label: 'Receita Total', value: `R$ ${totalIn.toLocaleString('pt-BR')}`, icon: TrendingUp, color: '#10B981' },
            { label: 'Despesas', value: `R$ ${totalOut.toLocaleString('pt-BR')}`, icon: TrendingDown, color: '#EF4444' },
            { label: 'Lucro Líquido', value: `R$ ${netProfit.toLocaleString('pt-BR')}`, icon: DollarSign, color: netProfit >= 0 ? '#8B5CF6' : '#EF4444' },
            { label: 'Ticket Médio', value: `R$ ${avgTicket}`, icon: BarChart3, color: '#F97316' },
          ].map((kpi) => (
            <div key={kpi.label} className="card-hover" style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                <p style={{ fontSize: '11px', color: '#8B8B9A', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{kpi.label}</p>
                <div style={{ width: '32px', height: '32px', background: `${kpi.color}20`, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <kpi.icon size={14} style={{ color: kpi.color }} />
                </div>
              </div>
              <p style={{ fontSize: '22px', fontWeight: '700', color: kpi.color }}>{kpi.value}</p>
            </div>
          ))}
        </div>

        {/* Balance Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.1), rgba(249,115,22,0.08))',
          border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: '16px', padding: '28px', marginBottom: '24px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px',
        }}>
          <div>
            <p style={{ fontSize: '13px', color: '#8B8B9A', marginBottom: '6px' }}>SALDO ATUAL</p>
            <p style={{
              fontSize: '40px', fontWeight: '800',
              background: 'linear-gradient(135deg, #8B5CF6, #EC4899, #F97316)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              R$ {netProfit.toLocaleString('pt-BR')}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => setShowModal(true)}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                border: 'none', borderRadius: '10px', padding: '10px 18px',
                color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
              }}
            >
              <Plus size={14} /> Nova Transação
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', padding: '10px 14px', color: '#8B8B9A', fontSize: '13px', cursor: 'pointer' }}>
              <Download size={14} /> CSV
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', padding: '10px 14px', color: '#8B8B9A', fontSize: '13px', cursor: 'pointer' }}>
              <Download size={14} /> PDF
            </button>
          </div>
        </div>

        {/* Category Breakdown */}
        <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', padding: '20px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#F8F8FF', marginBottom: '16px' }}>Receita por Categoria</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {Object.entries(catMap).map(([cat, val]) => {
              const pct = Math.round((val / totalIn) * 100);
              return (
                <div key={cat}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '13px', color: '#F8F8FF' }}>{cat}</span>
                    <span style={{ fontSize: '13px', color: '#10B981', fontWeight: '500' }}>R$ {val} ({pct}%)</span>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '3px', height: '4px' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, #8B5CF6, #EC4899)', borderRadius: '3px' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Table */}
        <div style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#F8F8FF' }}>Transações</h3>
            <div style={{ display: 'flex', gap: '6px' }}>
              {(['all', 'entrada', 'saída'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    background: filter === f ? 'rgba(139,92,246,0.2)' : 'transparent',
                    border: filter === f ? '1px solid rgba(139,92,246,0.4)' : '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '6px', padding: '5px 12px',
                    color: filter === f ? '#8B5CF6' : '#8B8B9A',
                    fontSize: '12px', cursor: 'pointer',
                  }}
                >
                  {f === 'all' ? 'Todos' : f === 'entrada' ? 'Entradas' : 'Saídas'}
                </button>
              ))}
            </div>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                {['Data', 'Descrição', 'Cliente', 'Categoria', 'Pagamento', 'Valor'].map((h) => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: '11px', color: '#8B8B9A', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 16px', fontSize: '12px', color: '#8B8B9A' }}>{t.date}</td>
                  <td style={{ padding: '12px 16px', fontSize: '13px', color: '#F8F8FF' }}>{t.description || t.category}</td>
                  <td style={{ padding: '12px 16px', fontSize: '12px', color: '#8B8B9A' }}>{t.client || '—'}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ fontSize: '11px', color: '#8B5CF6', background: 'rgba(139,92,246,0.1)', borderRadius: '4px', padding: '2px 7px' }}>{t.category}</span>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: '12px', color: '#8B8B9A' }}>{t.payment}</td>
                  <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '600', color: t.type === 'entrada' ? '#10B981' : '#EF4444' }}>
                    {t.type === 'entrada' ? '+' : '-'} R$ {t.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Transaction Modal */}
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
              <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#F8F8FF' }}>Nova Transação</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'transparent', border: 'none', color: '#8B8B9A', cursor: 'pointer' }}><X size={18} /></button>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              {(['entrada', 'saída'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setNewTx({ ...newTx, type: t })}
                  style={{
                    flex: 1, padding: '10px',
                    background: newTx.type === t
                      ? t === 'entrada' ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.15)'
                      : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${newTx.type === t ? (t === 'entrada' ? 'rgba(16,185,129,0.4)' : 'rgba(239,68,68,0.3)') : 'rgba(255,255,255,0.06)'}`,
                    borderRadius: '8px',
                    color: newTx.type === t ? (t === 'entrada' ? '#10B981' : '#EF4444') : '#8B8B9A',
                    fontSize: '13px', fontWeight: '500', cursor: 'pointer',
                  }}
                >
                  {t === 'entrada' ? '+ Entrada' : '- Saída'}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Valor (R$)', key: 'value', type: 'number', placeholder: '0,00' },
                { label: 'Descrição', key: 'description', type: 'text', placeholder: 'Descrição da transação' },
                { label: 'Cliente', key: 'client', type: 'text', placeholder: 'Nome do cliente (opcional)' },
                { label: 'Data', key: 'date', type: 'date', placeholder: '' },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '5px' }}>{label}</label>
                  <input
                    type={type}
                    value={(newTx as Record<string, string>)[key]}
                    onChange={(e) => setNewTx({ ...newTx, [key]: e.target.value })}
                    placeholder={placeholder}
                    style={{ width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '9px 12px', color: '#F8F8FF', fontSize: '13px', outline: 'none' }}
                  />
                </div>
              ))}

              <div>
                <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '5px' }}>Categoria</label>
                <select
                  value={newTx.category}
                  onChange={(e) => setNewTx({ ...newTx, category: e.target.value })}
                  style={{ width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '9px 12px', color: '#F8F8FF', fontSize: '13px', outline: 'none' }}
                >
                  {categories.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '5px' }}>Pagamento</label>
                <select
                  value={newTx.payment}
                  onChange={(e) => setNewTx({ ...newTx, payment: e.target.value })}
                  style={{ width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '9px 12px', color: '#F8F8FF', fontSize: '13px', outline: 'none' }}
                >
                  {paymentMethods.map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>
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
