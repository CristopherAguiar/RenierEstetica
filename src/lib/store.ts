import { create } from 'zustand';

export interface Client {
  id: number;
  name: string;
  phone: string;
  email?: string;
  score: number;
  totalSpent: number;
  lastVisit: string;
  status: 'VIP' | 'frequent' | 'regular' | 'inactive';
  avatar: string | null;
  points?: number;
  cashback?: number;
  skinType?: string;
  allergies?: string;
  medications?: string;
  complaints?: string;
}

export interface Service {
  id: number;
  name: string;
  duration: number;
  price: number;
  color: string;
  category?: string;
  active?: boolean;
}

export interface Professional {
  id: number;
  name: string;
  role: string;
  specialty: string;
  avatar: string | null;
  active: boolean;
}

export interface Appointment {
  id: number;
  date: string;
  time: string;
  clientId: number;
  clientName: string;
  serviceId: number;
  serviceName: string;
  professionalId: number;
  professionalName: string;
  duration: number;
  price: number;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  color: string;
  notes?: string;
}

export interface Transaction {
  id: number;
  date: string;
  type: 'entrada' | 'saída';
  category: string;
  value: number;
  client: string | null;
  payment: string;
  description?: string;
}

export interface Notification {
  id: number;
  type: 'info' | 'warning' | 'success' | 'alert';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface AutomationTemplate {
  id: number;
  name: string;
  type: 'confirmation' | 'reminder' | 'post_service' | 'inactive' | 'birthday' | 'campaign';
  channel: 'whatsapp' | 'email' | 'sms';
  message: string;
  active: boolean;
  triggerDays?: number;
}

interface AppState {
  clients: Client[];
  services: Service[];
  professionals: Professional[];
  appointments: Appointment[];
  transactions: Transaction[];
  notifications: Notification[];
  automationTemplates: AutomationTemplate[];
  selectedDate: string;
  sidebarOpen: boolean;
  setSelectedDate: (date: string) => void;
  setSidebarOpen: (open: boolean) => void;
  markNotificationRead: (id: number) => void;
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  addAppointment: (a: Omit<Appointment, 'id'>) => void;
  updateAppointmentStatus: (id: number, status: Appointment['status']) => void;
  addClient: (c: Omit<Client, 'id'>) => void;
}

const mockClients: Client[] = [
  { id: 1, name: 'Ana Silva', phone: '(11) 99999-1111', email: 'ana@email.com', score: 95, totalSpent: 3200, lastVisit: '2026-03-25', status: 'VIP', avatar: null, points: 320, cashback: 48, skinType: 'Mista', allergies: 'Nenhuma', medications: 'Nenhum', complaints: 'Manchas e oleosidade' },
  { id: 2, name: 'Maria Santos', phone: '(11) 99999-2222', email: 'maria@email.com', score: 72, totalSpent: 1850, lastVisit: '2026-02-10', status: 'inactive', avatar: null, points: 185, cashback: 27, skinType: 'Seca', allergies: 'Dipirona', medications: 'Anticoncepcional', complaints: 'Ressecamento' },
  { id: 3, name: 'Juliana Costa', phone: '(11) 99999-3333', email: 'juliana@email.com', score: 88, totalSpent: 2600, lastVisit: '2026-03-28', status: 'frequent', avatar: null, points: 260, cashback: 39, skinType: 'Normal', allergies: 'Nenhuma', medications: 'Nenhum', complaints: 'Flacidez' },
  { id: 4, name: 'Patricia Oliveira', phone: '(11) 99999-4444', email: 'patricia@email.com', score: 65, totalSpent: 980, lastVisit: '2026-03-15', status: 'regular', avatar: null, points: 98, cashback: 14, skinType: 'Oleosa', allergies: 'Penicilina', medications: 'Nenhum', complaints: 'Acne' },
  { id: 5, name: 'Fernanda Lima', phone: '(11) 99999-5555', email: 'fernanda@email.com', score: 91, totalSpent: 4100, lastVisit: '2026-03-29', status: 'VIP', avatar: null, points: 410, cashback: 61, skinType: 'Mista', allergies: 'Nenhuma', medications: 'Vitamina C', complaints: 'Envelhecimento' },
];

const mockServices: Service[] = [
  { id: 1, name: 'Limpeza de Pele', duration: 60, price: 180, color: '#8B5CF6', category: 'Facial', active: true },
  { id: 2, name: 'Hidratação Facial', duration: 45, price: 150, color: '#EC4899', category: 'Facial', active: true },
  { id: 3, name: 'Peeling Químico', duration: 90, price: 280, color: '#F97316', category: 'Facial', active: true },
  { id: 4, name: 'Drenagem Linfática', duration: 60, price: 200, color: '#10B981', category: 'Corporal', active: true },
  { id: 5, name: 'Microagulhamento', duration: 120, price: 450, color: '#3B82F6', category: 'Facial', active: true },
];

const mockProfessionals: Professional[] = [
  { id: 1, name: 'Dra. Renier', role: 'Esteticista Chefe', specialty: 'Facial e Corporal', avatar: null, active: true },
  { id: 2, name: 'Carolina Melo', role: 'Esteticista', specialty: 'Corporal', avatar: null, active: true },
];

const mockAppointments: Appointment[] = [
  { id: 1, date: '2026-03-30', time: '08:00', clientId: 1, clientName: 'Ana Silva', serviceId: 1, serviceName: 'Limpeza de Pele', professionalId: 1, professionalName: 'Dra. Renier', duration: 60, price: 180, status: 'confirmed', color: '#8B5CF6' },
  { id: 2, date: '2026-03-30', time: '09:00', clientId: 2, clientName: 'Maria Santos', serviceId: 2, serviceName: 'Hidratação Facial', professionalId: 1, professionalName: 'Dra. Renier', duration: 45, price: 150, status: 'pending', color: '#EC4899' },
  { id: 3, date: '2026-03-30', time: '10:30', clientId: 3, clientName: 'Juliana Costa', serviceId: 3, serviceName: 'Peeling Químico', professionalId: 1, professionalName: 'Dra. Renier', duration: 90, price: 280, status: 'confirmed', color: '#F97316' },
  { id: 4, date: '2026-03-30', time: '14:00', clientId: 4, clientName: 'Patricia Oliveira', serviceId: 4, serviceName: 'Drenagem Linfática', professionalId: 2, professionalName: 'Carolina Melo', duration: 60, price: 200, status: 'confirmed', color: '#10B981' },
  { id: 5, date: '2026-03-30', time: '15:30', clientId: 5, clientName: 'Fernanda Lima', serviceId: 5, serviceName: 'Microagulhamento', professionalId: 1, professionalName: 'Dra. Renier', duration: 120, price: 450, status: 'pending', color: '#3B82F6' },
  { id: 6, date: '2026-03-30', time: '17:00', clientId: 1, clientName: 'Ana Silva', serviceId: 2, serviceName: 'Hidratação Facial', professionalId: 2, professionalName: 'Carolina Melo', duration: 45, price: 150, status: 'confirmed', color: '#EC4899' },
  { id: 7, date: '2026-03-28', time: '10:00', clientId: 3, clientName: 'Juliana Costa', serviceId: 3, serviceName: 'Peeling Químico', professionalId: 1, professionalName: 'Dra. Renier', duration: 90, price: 280, status: 'completed', color: '#F97316' },
  { id: 8, date: '2026-03-27', time: '14:00', clientId: 5, clientName: 'Fernanda Lima', serviceId: 5, serviceName: 'Microagulhamento', professionalId: 1, professionalName: 'Dra. Renier', duration: 120, price: 450, status: 'completed', color: '#3B82F6' },
];

const mockTransactions: Transaction[] = [
  { id: 1, date: '2026-03-30', type: 'entrada', category: 'Serviço', value: 180, client: 'Ana Silva', payment: 'PIX', description: 'Limpeza de Pele' },
  { id: 2, date: '2026-03-30', type: 'entrada', category: 'Serviço', value: 150, client: 'Maria Santos', payment: 'Cartão', description: 'Hidratação Facial' },
  { id: 3, date: '2026-03-29', type: 'saída', category: 'Produtos', value: 320, client: null, payment: 'Transferência', description: 'Compra de insumos' },
  { id: 4, date: '2026-03-29', type: 'entrada', category: 'Serviço', value: 450, client: 'Fernanda Lima', payment: 'PIX', description: 'Microagulhamento' },
  { id: 5, date: '2026-03-28', type: 'entrada', category: 'Serviço', value: 280, client: 'Juliana Costa', payment: 'Dinheiro', description: 'Peeling Químico' },
  { id: 6, date: '2026-03-27', type: 'saída', category: 'Aluguel', value: 1500, client: null, payment: 'Débito', description: 'Aluguel do mês' },
  { id: 7, date: '2026-03-26', type: 'entrada', category: 'Serviço', value: 200, client: 'Patricia Oliveira', payment: 'PIX', description: 'Drenagem Linfática' },
  { id: 8, date: '2026-03-25', type: 'entrada', category: 'Serviço', value: 180, client: 'Ana Silva', payment: 'Cartão', description: 'Limpeza de Pele' },
];

const mockNotifications: Notification[] = [
  { id: 1, type: 'alert', title: 'Cliente Inativa', message: 'Maria Santos não visita há 48 dias. Enviar mensagem de retorno?', time: 'Agora', read: false },
  { id: 2, type: 'success', title: 'Pagamento Confirmado', message: 'PIX de Ana Silva recebido - R$ 180,00', time: '1h atrás', read: false },
  { id: 3, type: 'info', title: 'Lembrete de Agendamento', message: 'Fernanda Lima - Microagulhamento às 15:30', time: '2h atrás', read: false },
  { id: 4, type: 'warning', title: 'Estoque Baixo', message: 'Ácido Hialurônico com estoque crítico', time: '3h atrás', read: true },
  { id: 5, type: 'info', title: 'Aniversariante', message: 'Juliana Costa faz aniversário essa semana!', time: 'Ontem', read: true },
];

const mockAutomationTemplates: AutomationTemplate[] = [
  { id: 1, name: 'Confirmação de Agendamento', type: 'confirmation', channel: 'whatsapp', message: 'Olá {nome}! Confirmando seu agendamento para {data} às {hora}. Serviço: {servico}. Aguardamos você! 💆‍♀️', active: true },
  { id: 2, name: 'Lembrete 24h', type: 'reminder', channel: 'whatsapp', message: 'Oi {nome}! Lembrete: amanhã você tem {servico} às {hora} na Renier Estética. Até lá! ✨', active: true, triggerDays: 1 },
  { id: 3, name: 'Pós-Atendimento', type: 'post_service', channel: 'whatsapp', message: 'Olá {nome}! Como você está se sentindo após o {servico}? Seu próximo retorno ideal é em {retorno}. Qualquer dúvida, estou aqui! 🌸', active: true, triggerDays: 1 },
  { id: 4, name: 'Reativação de Inativas', type: 'inactive', channel: 'whatsapp', message: 'Saudades de você, {nome}! Faz {dias} dias desde sua última visita. Temos uma oferta especial esperando por você. Que tal agendar? 💝', active: true, triggerDays: 30 },
  { id: 5, name: 'Parabéns Aniversariante', type: 'birthday', channel: 'whatsapp', message: 'Feliz aniversário, {nome}! 🎂🎉 Para celebrar com você, preparamos um mimo especial. Venha nos visitar esse mês e ganhe 20% de desconto!', active: true },
];

export const useStore = create<AppState>((set) => ({
  clients: mockClients,
  services: mockServices,
  professionals: mockProfessionals,
  appointments: mockAppointments,
  transactions: mockTransactions,
  notifications: mockNotifications,
  automationTemplates: mockAutomationTemplates,
  selectedDate: '2026-03-30',
  sidebarOpen: true,

  setSelectedDate: (date) => set({ selectedDate: date }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),

  addTransaction: (t) =>
    set((state) => ({
      transactions: [{ ...t, id: state.transactions.length + 1 }, ...state.transactions],
    })),

  addAppointment: (a) =>
    set((state) => ({
      appointments: [...state.appointments, { ...a, id: state.appointments.length + 1 }],
    })),

  updateAppointmentStatus: (id, status) =>
    set((state) => ({
      appointments: state.appointments.map((a) =>
        a.id === id ? { ...a, status } : a
      ),
    })),

  addClient: (c) =>
    set((state) => ({
      clients: [...state.clients, { ...c, id: state.clients.length + 1 }],
    })),
}));
