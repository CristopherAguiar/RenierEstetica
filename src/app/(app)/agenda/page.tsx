'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import TopBar from '@/components/layout/TopBar';
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { format, addDays, subDays, startOfWeek } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const HOURS = Array.from({ length: 13 }, (_, i) => i + 8); // 8 to 20

function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

function minutesToPx(minutes: number, pxPerMin = 1.2): number {
  return (minutes - 8 * 60) * pxPerMin;
}

const PX_PER_MIN = 1.4;
const TOTAL_HEIGHT = (12 * 60) * PX_PER_MIN; // 8:00 to 20:00

export default function AgendaPage() {
  const { appointments, services, clients, professionals, addAppointment } = useStore();
  const [currentDate, setCurrentDate] = useState(new Date('2026-03-30'));
  const [view, setView] = useState<'day' | 'week'>('day');
  const [showModal, setShowModal] = useState(false);
  const [selectedAppt, setSelectedAppt] = useState<typeof appointments[0] | null>(null);
  const [newAppt, setNewAppt] = useState({ clientId: 1, serviceId: 1, time: '09:00', professionalId: 1, notes: '' });

  const dateStr = format(currentDate, 'yyyy-MM-dd');
  const todayAppts = appointments.filter((a) => a.date === dateStr);

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const statusColor = (s: string) => s === 'confirmed' ? '#10B981' : s === 'pending' ? '#F59E0B' : '#EF4444';
  const statusLabel = (s: string) => s === 'confirmed' ? 'Confirmado' : s === 'pending' ? 'Pendente' : 'Cancelado';

  function handleAddAppointment() {
    const client = clients.find(c => c.id === newAppt.clientId)!;
    const service = services.find(s => s.id === newAppt.serviceId)!;
    const prof = professionals.find(p => p.id === newAppt.professionalId)!;
    addAppointment({
      date: dateStr,
      time: newAppt.time,
      clientId: client.id,
      clientName: client.name,
      serviceId: service.id,
      serviceName: service.name,
      professionalId: prof.id,
      professionalName: prof.name,
      duration: service.duration,
      price: service.price,
      status: 'pending',
      color: service.color,
      notes: newAppt.notes,
    });
    setShowModal(false);
  }

  const miniCalDays = Array.from({ length: 35 }, (_, i) => {
    const d = new Date(2026, 2, 1); // March 2026
    d.setDate(i - d.getDay() + 1);
    return d;
  });

  return (
    <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <TopBar title="Agenda" subtitle="Gerencie seus agendamentos" />

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Mini Sidebar */}
        <div style={{
          width: '220px', borderRight: '1px solid rgba(255,255,255,0.06)',
          padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px',
          overflowY: 'auto', background: '#111118',
        }}>
          {/* Mini Calendar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#F8F8FF' }}>Março 2026</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px', marginBottom: '4px' }}>
              {['D','S','T','Q','Q','S','S'].map((d, i) => (
                <span key={i} style={{ textAlign: 'center', fontSize: '10px', color: '#8B8B9A', padding: '2px 0' }}>{d}</span>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px' }}>
              {miniCalDays.map((d, i) => {
                const isToday = format(d, 'yyyy-MM-dd') === dateStr;
                const isCurrentMonth = d.getMonth() === 2;
                return (
                  <button
                    key={i}
                    onClick={() => setCurrentDate(d)}
                    style={{
                      aspectRatio: '1',
                      background: isToday ? 'linear-gradient(135deg, #8B5CF6, #EC4899)' : 'transparent',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '11px',
                      color: isToday ? '#fff' : isCurrentMonth ? '#F8F8FF' : '#5A5A6A',
                      cursor: 'pointer',
                      fontWeight: isToday ? '600' : '400',
                    }}
                  >
                    {d.getDate()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Professionals */}
          <div>
            <p style={{ fontSize: '11px', fontWeight: '600', color: '#8B8B9A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>Profissionais</p>
            {useStore.getState().professionals.map((p) => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <div style={{ width: '28px', height: '28px', background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: '#fff', fontWeight: '600' }}>
                  {p.name[0]}
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: '#F8F8FF' }}>{p.name.split(' ')[0]}</p>
                  <p style={{ fontSize: '10px', color: '#8B8B9A' }}>{p.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Services Legend */}
          <div>
            <p style={{ fontSize: '11px', fontWeight: '600', color: '#8B8B9A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>Serviços</p>
            {services.map((s) => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: s.color, flexShrink: 0 }} />
                <span style={{ fontSize: '11px', color: '#8B8B9A' }}>{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Calendar */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Toolbar */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)',
            background: '#0A0A0F',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                onClick={() => setCurrentDate(subDays(currentDate, 1))}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '6px 8px', color: '#F8F8FF', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              >
                <ChevronLeft size={16} />
              </button>
              <h2 style={{ fontSize: '15px', fontWeight: '600', color: '#F8F8FF', minWidth: '180px', textAlign: 'center' }}>
                {format(currentDate, "EEEE, d 'de' MMMM", { locale: ptBR })}
              </h2>
              <button
                onClick={() => setCurrentDate(addDays(currentDate, 1))}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '6px 8px', color: '#F8F8FF', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              >
                <ChevronRight size={16} />
              </button>
              <button
                onClick={() => setCurrentDate(new Date('2026-03-30'))}
                style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '6px 12px', color: '#8B8B9A', cursor: 'pointer', fontSize: '12px' }}
              >
                Hoje
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ display: 'flex', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', overflow: 'hidden' }}>
                {(['day', 'week'] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setView(v)}
                    style={{
                      padding: '6px 14px', border: 'none', cursor: 'pointer', fontSize: '12px', fontWeight: '500',
                      background: view === v ? 'rgba(139,92,246,0.2)' : 'transparent',
                      color: view === v ? '#8B5CF6' : '#8B8B9A',
                    }}
                  >
                    {v === 'day' ? 'Dia' : 'Semana'}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowModal(true)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                  border: 'none', borderRadius: '8px', padding: '8px 14px',
                  color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                }}
              >
                <Plus size={14} /> Agendar
              </button>
            </div>
          </div>

          {/* Timeline */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px 20px' }}>
            <div style={{ position: 'relative', display: 'flex', marginTop: '12px' }}>
              {/* Hour labels */}
              <div style={{ width: '50px', flexShrink: 0, position: 'relative', height: `${TOTAL_HEIGHT}px` }}>
                {HOURS.map((h) => (
                  <div
                    key={h}
                    style={{
                      position: 'absolute',
                      top: `${minutesToPx(h * 60, PX_PER_MIN)}px`,
                      fontSize: '11px',
                      color: '#8B8B9A',
                      transform: 'translateY(-50%)',
                    }}
                  >
                    {h}:00
                  </div>
                ))}
              </div>

              {/* Grid + appointments */}
              <div style={{ flex: 1, position: 'relative', height: `${TOTAL_HEIGHT}px` }}>
                {/* Hour lines */}
                {HOURS.map((h) => (
                  <div
                    key={h}
                    style={{
                      position: 'absolute',
                      top: `${minutesToPx(h * 60, PX_PER_MIN)}px`,
                      left: 0,
                      right: 0,
                      height: '1px',
                      background: 'rgba(255,255,255,0.05)',
                    }}
                  />
                ))}

                {/* Appointments */}
                {todayAppts.map((appt) => {
                  const topMin = timeToMinutes(appt.time);
                  const top = minutesToPx(topMin, PX_PER_MIN);
                  const height = Math.max(appt.duration * PX_PER_MIN, 40);
                  return (
                    <div
                      key={appt.id}
                      onClick={() => setSelectedAppt(appt)}
                      style={{
                        position: 'absolute',
                        top: `${top}px`,
                        left: '8px',
                        right: '8px',
                        height: `${height}px`,
                        background: `${appt.color}20`,
                        border: `1px solid ${appt.color}60`,
                        borderLeft: `3px solid ${appt.color}`,
                        borderRadius: '8px',
                        padding: '6px 10px',
                        cursor: 'pointer',
                        overflow: 'hidden',
                        transition: 'transform 0.1s, box-shadow 0.1s',
                        zIndex: 10,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.01)';
                        e.currentTarget.style.boxShadow = `0 4px 20px ${appt.color}30`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <p style={{ fontSize: '12px', fontWeight: '600', color: '#F8F8FF', marginBottom: '1px' }}>{appt.clientName}</p>
                          {height > 50 && <p style={{ fontSize: '11px', color: '#8B8B9A' }}>{appt.serviceName}</p>}
                        </div>
                        <span style={{
                          fontSize: '10px', fontWeight: '500',
                          color: statusColor(appt.status),
                          background: `${statusColor(appt.status)}20`,
                          borderRadius: '4px', padding: '2px 5px',
                        }}>
                          {statusLabel(appt.status)}
                        </span>
                      </div>
                      {height > 60 && (
                        <p style={{ fontSize: '11px', color: '#8B8B9A', marginTop: '4px' }}>
                          {appt.time} · {appt.duration}min · R$ {appt.price}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Appointment Detail Modal */}
      {selectedAppt && (
        <div
          onClick={() => setSelectedAppt(null)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '28px', width: '400px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#F8F8FF' }}>Detalhes do Agendamento</h2>
              <button onClick={() => setSelectedAppt(null)} style={{ background: 'transparent', border: 'none', color: '#8B8B9A', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                ['Cliente', selectedAppt.clientName],
                ['Serviço', selectedAppt.serviceName],
                ['Profissional', selectedAppt.professionalName],
                ['Horário', `${selectedAppt.time} · ${selectedAppt.duration}min`],
                ['Valor', `R$ ${selectedAppt.price}`],
                ['Status', statusLabel(selectedAppt.status)],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '13px', color: '#8B8B9A' }}>{label}</span>
                  <span style={{ fontSize: '13px', color: '#F8F8FF', fontWeight: '500' }}>{value}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
              <button
                onClick={() => { useStore.getState().updateAppointmentStatus(selectedAppt.id, 'confirmed'); setSelectedAppt(null); }}
                style={{ flex: 1, background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '8px', padding: '8px', color: '#10B981', fontSize: '12px', fontWeight: '500', cursor: 'pointer' }}
              >
                Confirmar
              </button>
              <button
                onClick={() => { useStore.getState().updateAppointmentStatus(selectedAppt.id, 'cancelled'); setSelectedAppt(null); }}
                style={{ flex: 1, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', padding: '8px', color: '#EF4444', fontSize: '12px', fontWeight: '500', cursor: 'pointer' }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Appointment Modal */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: '#16161E', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '28px', width: '420px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#F8F8FF' }}>Novo Agendamento</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'transparent', border: 'none', color: '#8B8B9A', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Client */}
              <div>
                <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '6px' }}>Cliente</label>
                <select
                  value={newAppt.clientId}
                  onChange={(e) => setNewAppt({ ...newAppt, clientId: Number(e.target.value) })}
                  style={{ width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '10px', color: '#F8F8FF', fontSize: '13px', outline: 'none' }}
                >
                  {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              {/* Service */}
              <div>
                <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '6px' }}>Serviço</label>
                <select
                  value={newAppt.serviceId}
                  onChange={(e) => setNewAppt({ ...newAppt, serviceId: Number(e.target.value) })}
                  style={{ width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '10px', color: '#F8F8FF', fontSize: '13px', outline: 'none' }}
                >
                  {services.map((s) => <option key={s.id} value={s.id}>{s.name} — R$ {s.price} ({s.duration}min)</option>)}
                </select>
              </div>
              {/* Professional */}
              <div>
                <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '6px' }}>Profissional</label>
                <select
                  value={newAppt.professionalId}
                  onChange={(e) => setNewAppt({ ...newAppt, professionalId: Number(e.target.value) })}
                  style={{ width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '10px', color: '#F8F8FF', fontSize: '13px', outline: 'none' }}
                >
                  {professionals.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              {/* Time */}
              <div>
                <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '6px' }}>Horário</label>
                <input
                  type="time"
                  value={newAppt.time}
                  onChange={(e) => setNewAppt({ ...newAppt, time: e.target.value })}
                  style={{ width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '10px', color: '#F8F8FF', fontSize: '13px', outline: 'none' }}
                />
              </div>
              {/* Notes */}
              <div>
                <label style={{ fontSize: '12px', color: '#8B8B9A', display: 'block', marginBottom: '6px' }}>Observações</label>
                <textarea
                  value={newAppt.notes}
                  onChange={(e) => setNewAppt({ ...newAppt, notes: e.target.value })}
                  rows={2}
                  style={{ width: '100%', background: '#111118', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '10px', color: '#F8F8FF', fontSize: '13px', outline: 'none', resize: 'vertical' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowModal(false)} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '10px 18px', color: '#8B8B9A', fontSize: '13px', cursor: 'pointer' }}>Cancelar</button>
              <button
                onClick={handleAddAppointment}
                style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', border: 'none', borderRadius: '8px', padding: '10px 18px', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
              >
                Agendar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
