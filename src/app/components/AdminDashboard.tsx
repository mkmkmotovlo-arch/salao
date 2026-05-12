import { useState } from 'react';
import {
  Calendar, DollarSign, Home, LogOut, Settings, TrendingUp, Users, Check, X,
  MessageCircle, CreditCard, AlertTriangle, Clock, Star, Plus, Bell,
  Send, ChevronRight, Package, Scissors,
  Building2, Shield, Zap, RefreshCw, Eye, Edit, Trash2, UserX, Heart
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip,
  LineChart, Line, XAxis, YAxis, CartesianGrid, BarChart, Bar
} from 'recharts';

interface AdminDashboardProps {
  onLogout: () => void;
}

type AdminTab = 'dashboard' | 'agenda' | 'fidelizacao' | 'marketing' | 'cobranca' | 'configuracoes';
type SettingsTab = 'perfil' | 'equipe' | 'horario' | 'pagamento' | 'assinatura';
type CobrancaTab = 'inadimplencia' | 'checkout';

const navItems = [
  { id: 'dashboard' as AdminTab, label: 'Dashboard', icon: Home },
  { id: 'agenda' as AdminTab, label: 'Agenda', icon: Calendar },
  { id: 'fidelizacao' as AdminTab, label: 'Fidelização', icon: Heart },
  { id: 'marketing' as AdminTab, label: 'Marketing', icon: MessageCircle },
  { id: 'cobranca' as AdminTab, label: 'Cobrança', icon: CreditCard },
  { id: 'configuracoes' as AdminTab, label: 'Configurações', icon: Settings },
];

const settingsItems = [
  { id: 'perfil' as SettingsTab, label: 'Perfil do Salão', icon: Building2 },
  { id: 'equipe' as SettingsTab, label: 'Membros da Equipe', icon: Users },
  { id: 'horario' as SettingsTab, label: 'Horário de Funcionamento', icon: Clock },
  { id: 'pagamento' as SettingsTab, label: 'Integração de Pagamento', icon: CreditCard },
  { id: 'assinatura' as SettingsTab, label: 'Minha Assinatura BeautyFlow', icon: Zap },
];

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [settingsTab, setSettingsTab] = useState<SettingsTab>('perfil');
  const [cobrancaTab, setCobrancaTab] = useState<CobrancaTab>('inadimplencia');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const stats = [
    { title: 'Agendamentos Hoje', value: '12', icon: Calendar, color: 'text-primary', bg: 'bg-pink-50' },
    { title: 'Entradas do Mês', value: 'R$ 18.480', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'Clientes em Risco', value: '23', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50', alert: true },
    { title: 'Receita de Pacotes', value: 'R$ 4.200', icon: Package, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const riskClients = [
    { name: 'Fernanda Rocha', lastVisit: '42 dias atrás', service: 'Coloração', value: 'R$ 280' },
    { name: 'Letícia Moura', lastVisit: '38 dias atrás', service: 'Corte + Escova', value: 'R$ 120' },
    { name: 'Priscila Barros', lastVisit: '35 dias atrás', service: 'Manicure', value: 'R$ 80' },
    { name: 'Débora Campos', lastVisit: '33 dias atrás', service: 'Sobrancelha', value: 'R$ 60' },
  ];

  const chartData = [
    { name: 'Entradas', value: 18480, color: '#10B981' },
    { name: 'Pacotes', value: 4200, color: '#8B5CF6' },
    { name: 'Saídas', value: 3200, color: '#F59E0B' },
  ];

  const revenueData = [
    { month: 'Nov', receita: 14200, pacotes: 2800 },
    { month: 'Dez', receita: 15800, pacotes: 3100 },
    { month: 'Jan', receita: 13400, pacotes: 2600 },
    { month: 'Fev', receita: 16200, pacotes: 3800 },
    { month: 'Mar', receita: 17500, pacotes: 4000 },
    { month: 'Abr', receita: 18480, pacotes: 4200 },
  ];

  const todayAppointments = [
    { id: 1, client: 'Maria Silva', service: 'Corte + Escova', time: '09:00', status: 'completed', professional: 'Camila' },
    { id: 2, client: 'Ana Costa', service: 'Manicure + Pedicure', time: '10:30', status: 'completed', professional: 'Juliana' },
    { id: 3, client: 'Julia Santos', service: 'Coloração — Nevou 80', time: '14:00', status: 'pending', professional: 'Camila' },
    { id: 4, client: 'Carla Souza', service: 'Design de Sobrancelhas', time: '15:30', status: 'pending', professional: 'Beatriz' },
    { id: 5, client: 'Beatriz Lima', service: 'Escova Progressiva', time: '16:00', status: 'pending', professional: 'Camila' },
    { id: 6, client: 'Patricia Neves', service: 'Combo Mensal', time: '17:00', status: 'pending', professional: 'Juliana' },
  ];

  const packages = [
    {
      id: 1, name: 'Combo Mensal', price: 'R$ 280/mês', subscribers: 34, color: 'from-pink-500 to-rose-500',
      services: ['Corte', 'Pigmentação', 'Sobrancelha'], status: 'active'
    },
    {
      id: 2, name: 'Nevou 80', price: 'R$ 380/mês', subscribers: 18, color: 'from-purple-500 to-indigo-500',
      services: ['Descoloração', 'Tônico', 'Hidratação'], status: 'active'
    },
    {
      id: 3, name: 'Club Beleza Full', price: 'R$ 520/mês', subscribers: 9, color: 'from-amber-500 to-orange-500',
      services: ['Corte', 'Coloração', 'Manicure', 'Pedicure', 'Sobrancelha'], status: 'active'
    },
    {
      id: 4, name: 'Manicure Mensal', price: 'R$ 120/mês', subscribers: 52, color: 'from-teal-500 to-emerald-500',
      services: ['Manicure', 'Pedicure'], status: 'active'
    },
  ];

  const packageSubscribers = [
    { name: 'Ana Beatriz Santos', package: 'Combo Mensal', since: 'Jan 2025', status: 'active', nextPayment: '15/05' },
    { name: 'Marina Ferreira', package: 'Nevou 80', since: 'Fev 2025', status: 'active', nextPayment: '08/05' },
    { name: 'Gabriela Lopes', package: 'Club Beleza Full', since: 'Mar 2025', status: 'overdue', nextPayment: 'Vencido' },
    { name: 'Rafaela Cunha', package: 'Manicure Mensal', since: 'Abr 2025', status: 'active', nextPayment: '20/05' },
    { name: 'Isabela Torres', package: 'Combo Mensal', since: 'Jan 2025', status: 'active', nextPayment: '15/05' },
  ];

  const marketingMessages = [
    {
      id: 1, name: 'Lembrete de Retorno', trigger: 'Cliente sem visita há 30 dias',
      message: 'Oi {nome}! 💕 Já faz um tempo que não te vemos no Salão Elegance. Que tal marcar um horário? Temos novidades esperando por você! 🌸',
      enabled: true, sent: 48, category: 'Retenção'
    },
    {
      id: 2, name: 'Feliz Aniversário com Desconto', trigger: 'No dia do aniversário da cliente',
      message: '🎂 Feliz Aniversário, {nome}! Presente especial: 20% OFF em qualquer serviço durante o seu mês de aniversário. Aproveite! 🎁',
      enabled: true, sent: 23, category: 'Fidelização'
    },
    {
      id: 3, name: 'Lembrete de Agendamento', trigger: '24 horas antes do agendamento',
      message: '📅 Lembrete: você tem um agendamento amanhã às {hora} no Salão Elegance. Serviço: {servico}. Até lá! ✨',
      enabled: true, sent: 156, category: 'Agenda'
    },
    {
      id: 4, name: 'Confirmação de Agendamento', trigger: 'Após novo agendamento',
      message: '✅ Agendamento confirmado! {nome}, te esperamos no dia {data} às {hora}. Qualquer dúvida, estamos aqui! 💬',
      enabled: true, sent: 89, category: 'Agenda'
    },
    {
      id: 5, name: 'Oferta Pacote Exclusivo', trigger: 'Clientes sem pacote ativo',
      message: '🌟 {nome}, você sabia que temos pacotes mensais com até 30% de economia? Fala com a gente e monte seu Combo! 💅',
      enabled: false, sent: 12, category: 'Vendas'
    },
    {
      id: 6, name: 'Pesquisa de Satisfação', trigger: '2 horas após o atendimento',
      message: 'Olá {nome}! Como foi seu atendimento hoje? Sua opinião é muito importante pra gente! ⭐ Avalie de 1 a 5.',
      enabled: true, sent: 74, category: 'Qualidade'
    },
  ];

  const inadimplentes = [
    { id: 1, client: 'Gabriela Lopes', package: 'Club Beleza Full', value: 'R$ 520', daysLate: 8, card: '**** 4521', status: 'refused' },
    { id: 2, client: 'Amanda Freitas', package: 'Combo Mensal', value: 'R$ 280', daysLate: 3, card: '**** 7893', status: 'refused' },
    { id: 3, client: 'Vanessa Porto', package: 'Nevou 80', value: 'R$ 380', daysLate: 15, card: '**** 2234', status: 'blocked' },
    { id: 4, client: 'Tatiane Braga', package: 'Manicure Mensal', value: 'R$ 120', daysLate: 5, card: '**** 6677', status: 'refused' },
  ];

  const teamMembers = [
    { id: 1, name: 'Camila Rodrigues', role: 'Cabeleireira Sênior', services: ['Corte', 'Coloração', 'Escova'], color: 'bg-pink-100 text-pink-700', status: 'active' },
    { id: 2, name: 'Juliana Mendes', role: 'Manicure / Pedicure', services: ['Manicure', 'Pedicure', 'Nail Art'], color: 'bg-purple-100 text-purple-700', status: 'active' },
    { id: 3, name: 'Beatriz Alves', role: 'Esteticista', services: ['Sobrancelha', 'Cílios', 'Depilação'], color: 'bg-amber-100 text-amber-700', status: 'active' },
    { id: 4, name: 'Renata Costa', role: 'Recepcionista', services: ['Atendimento', 'Agendamento'], color: 'bg-teal-100 text-teal-700', status: 'active' },
  ];

  const businessHours = [
    { day: 'Segunda-feira', open: '09:00', close: '19:00', active: true },
    { day: 'Terça-feira', open: '09:00', close: '19:00', active: true },
    { day: 'Quarta-feira', open: '09:00', close: '19:00', active: true },
    { day: 'Quinta-feira', open: '09:00', close: '20:00', active: true },
    { day: 'Sexta-feira', open: '09:00', close: '20:00', active: true },
    { day: 'Sábado', open: '09:00', close: '17:00', active: true },
    { day: 'Domingo', open: '—', close: '—', active: false },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`w-64 bg-card border-r border-border flex-col z-50 transition-all ${sidebarOpen ? 'flex fixed h-full' : 'hidden md:flex'}`}>
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-pink-700 rounded-xl flex items-center justify-center shadow-md">
              <Scissors className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-sm">Salão Elegance</h2>
              <p className="text-xs text-muted-foreground">Admin do Salão</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm ${
                activeTab === item.id
                  ? 'bg-primary text-white shadow-sm'
                  : 'hover:bg-accent text-foreground'
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
              {item.id === 'fidelizacao' && (
                <span className="ml-auto bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full">4</span>
              )}
              {item.id === 'cobranca' && (
                <span className="ml-auto bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">4</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border space-y-1">
          <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-accent">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white text-xs font-semibold">CA</span>
            </div>
            <div>
              <p className="text-xs font-medium">Carla Admin</p>
              <p className="text-xs text-muted-foreground">Plano Premium</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-destructive/10 text-destructive transition-colors text-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto min-w-0">
        {/* Header */}
        <header className="bg-card border-b border-border px-6 py-4 sticky top-0 z-40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                className="md:hidden p-2 rounded-lg hover:bg-accent"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <div className="w-5 h-0.5 bg-foreground mb-1" />
                <div className="w-5 h-0.5 bg-foreground mb-1" />
                <div className="w-5 h-0.5 bg-foreground" />
              </button>
              <div>
                <h1 className="text-lg font-semibold">
                  {navItems.find(n => n.id === activeTab)?.label}
                </h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  {new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="relative p-2 rounded-xl hover:bg-accent transition-colors">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
              </button>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-1" />
                <span className="hidden sm:inline">Novo Agendamento</span>
              </Button>
            </div>
          </div>
        </header>

        {/* ─── DASHBOARD ─── */}
        {activeTab === 'dashboard' && (
          <div className="p-6 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <Card key={i} className={stat.alert ? 'border-amber-200' : ''}>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-2.5 rounded-xl ${stat.bg}`}>
                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      {stat.alert && (
                        <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">Atenção</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-semibold mt-1">{stat.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Revenue chart */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Receita Total vs Pacotes (6 meses)</CardTitle>
                  <CardDescription>Comparativo de receita por tipo de serviço</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={230}>
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F3E8F5" />
                      <XAxis dataKey="month" stroke="#94A3B8" tick={{ fontSize: 12 }} />
                      <YAxis stroke="#94A3B8" tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                      <Tooltip formatter={(v: number) => `R$ ${v.toLocaleString('pt-BR')}`} />
                      <Legend />
                      <Bar dataKey="receita" name="Receita Total" fill="#EC4899" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="pacotes" name="Pacotes" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Pie */}
              <Card>
                <CardHeader>
                  <CardTitle>Distribuição (Mês)</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie data={chartData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={4} dataKey="value">
                        {chartData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                      </Pie>
                      <Tooltip formatter={(v: number) => `R$ ${v.toLocaleString('pt-BR')}`} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2 mt-2">
                    {chartData.map((item, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                          <span className="text-muted-foreground">{item.name}</span>
                        </div>
                        <span className="font-medium">R$ {item.value.toLocaleString('pt-BR')}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Risk clients + Agenda */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-amber-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2 text-amber-700">
                        <AlertTriangle className="w-4 h-4" />
                        Clientes em Risco
                      </CardTitle>
                      <CardDescription>Não visitam há mais de 30 dias</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" className="text-amber-700 border-amber-300 hover:bg-amber-50">
                      <Send className="w-3 h-3 mr-1" /> Disparar WhatsApp
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {riskClients.map((c, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-amber-50 rounded-xl border border-amber-100">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-amber-200 flex items-center justify-center">
                            <span className="text-amber-800 text-xs font-semibold">{c.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium">{c.name}</p>
                            <p className="text-xs text-muted-foreground">{c.service} · {c.lastVisit}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-amber-700">{c.value}</p>
                          <button className="text-xs text-primary hover:underline mt-0.5">Contatar</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Agenda de Hoje</CardTitle>
                  <CardDescription>{todayAppointments.length} agendamentos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {todayAppointments.slice(0, 5).map((apt) => (
                      <div key={apt.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-accent transition-colors">
                        <div className="text-center min-w-[44px]">
                          <span className="text-sm font-semibold text-primary">{apt.time}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{apt.client}</p>
                          <p className="text-xs text-muted-foreground truncate">{apt.service}</p>
                        </div>
                        <span className={`shrink-0 text-xs px-2 py-0.5 rounded-full ${
                          apt.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-pink-100 text-pink-700'
                        }`}>
                          {apt.status === 'completed' ? 'Concluído' : 'Pendente'}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* ─── AGENDA ─── */}
        {activeTab === 'agenda' && (
          <div className="p-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Agendamentos de Hoje</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">← Anterior</Button>
                    <Button variant="outline" size="sm">Próximo →</Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {todayAppointments.map((apt) => (
                    <div key={apt.id} className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-colors ${
                      apt.status === 'completed' ? 'border-green-200 bg-green-50' : 'border-border bg-card hover:bg-accent'
                    }`}>
                      <div className="text-center min-w-[52px]">
                        <span className="text-primary font-semibold">{apt.time}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium">{apt.client}</p>
                        <p className="text-sm text-muted-foreground">{apt.service}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Prof: {apt.professional}</p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        {apt.status === 'pending' ? (
                          <>
                            <Button size="sm" className="gap-1"><Check className="w-3 h-3" /> Concluir</Button>
                            <Button size="sm" variant="outline" className="gap-1 text-destructive border-destructive hover:bg-destructive/10">
                              <X className="w-3 h-3" /> Cancelar
                            </Button>
                          </>
                        ) : (
                          <span className="flex items-center gap-1.5 text-green-600 text-sm font-medium">
                            <Check className="w-4 h-4" /> Concluído
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ─── FIDELIZAÇÃO ─── */}
        {activeTab === 'fidelizacao' && (
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-lg">Clube de Assinatura</h2>
                <p className="text-sm text-muted-foreground">Gerencie pacotes recorrentes para suas clientes</p>
              </div>
              <Button className="gap-2"><Plus className="w-4 h-4" /> Criar Pacote</Button>
            </div>

            {/* Revenue de Pacotes summary */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Pacotes Ativos', value: '4', icon: Package, color: 'text-primary', bg: 'bg-pink-50' },
                { label: 'Assinantes Totais', value: '113', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
                { label: 'Receita de Pacotes', value: 'R$ 4.200', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Taxa de Retenção', value: '94%', icon: Star, color: 'text-amber-600', bg: 'bg-amber-50' },
              ].map((s, i) => (
                <Card key={i}>
                  <CardContent className="p-5">
                    <div className={`inline-flex p-2.5 rounded-xl ${s.bg} mb-3`}>
                      <s.icon className={`w-5 h-5 ${s.color}`} />
                    </div>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                    <p className="text-2xl font-semibold mt-1">{s.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Packages grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {packages.map((pkg) => (
                <Card key={pkg.id} className="overflow-hidden">
                  <div className={`h-2 bg-gradient-to-r ${pkg.color}`} />
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{pkg.name}</h3>
                        <p className="text-xl font-bold text-primary mt-0.5">{pkg.price}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-xs font-medium bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Ativo</span>
                        <span className="text-sm text-muted-foreground">{pkg.subscribers} assinantes</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {pkg.services.map((s, i) => (
                        <span key={i} className="text-xs bg-secondary text-foreground px-2.5 py-1 rounded-full">{s}</span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="gap-1 flex-1"><Edit className="w-3 h-3" /> Editar</Button>
                      <Button size="sm" variant="outline" className="gap-1 flex-1"><Eye className="w-3 h-3" /> Assinantes</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Subscribers table */}
            <Card>
              <CardHeader>
                <CardTitle>Assinantes Recentes</CardTitle>
                <CardDescription>Clientes com pacotes ativos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">Cliente</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">Pacote</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">Desde</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">Próx. Pgto.</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {packageSubscribers.map((sub, i) => (
                        <tr key={i} className="border-b border-border hover:bg-accent transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-primary text-xs font-semibold">{sub.name.charAt(0)}</span>
                              </div>
                              <span className="text-sm font-medium">{sub.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-muted-foreground">{sub.package}</td>
                          <td className="py-3 px-4 text-sm text-muted-foreground">{sub.since}</td>
                          <td className="py-3 px-4 text-sm">{sub.nextPayment}</td>
                          <td className="py-3 px-4">
                            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                              sub.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                              {sub.status === 'active' ? 'Ativo' : 'Inadimplente'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ─── MARKETING ─── */}
        {activeTab === 'marketing' && (
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-lg">Marketing Automático via WhatsApp</h2>
                <p className="text-sm text-muted-foreground">Mensagens enviadas automaticamente para engajar suas clientes</p>
              </div>
              <Button className="gap-2"><Plus className="w-4 h-4" /> Nova Mensagem</Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Mensagens Ativas', value: '5', color: 'text-primary', bg: 'bg-pink-50', icon: MessageCircle },
                { label: 'Enviadas no Mês', value: '402', color: 'text-green-600', bg: 'bg-green-50', icon: Send },
                { label: 'Taxa de Abertura', value: '87%', color: 'text-blue-600', bg: 'bg-blue-50', icon: Eye },
                { label: 'Retornos Gerados', value: '34', color: 'text-purple-600', bg: 'bg-purple-50', icon: RefreshCw },
              ].map((s, i) => (
                <Card key={i}>
                  <CardContent className="p-5">
                    <div className={`inline-flex p-2.5 rounded-xl ${s.bg} mb-3`}>
                      <s.icon className={`w-5 h-5 ${s.color}`} />
                    </div>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                    <p className="text-2xl font-semibold mt-1">{s.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Messages list */}
            <div className="space-y-4">
              {marketingMessages.map((msg) => (
                <Card key={msg.id}>
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
                        <MessageCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className="font-semibold text-sm">{msg.name}</h3>
                          <span className="text-xs bg-secondary text-foreground px-2 py-0.5 rounded-full">{msg.category}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">
                          <span className="font-medium">Gatilho:</span> {msg.trigger}
                        </p>
                        <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                          <p className="text-sm text-foreground/80 leading-relaxed">{msg.message}</p>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">{msg.sent} envios este mês</p>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <button
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            msg.enabled ? 'bg-primary' : 'bg-gray-300'
                          }`}
                        >
                          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                            msg.enabled ? 'translate-x-6' : 'translate-x-1'
                          }`} />
                        </button>
                        <span className="text-xs text-muted-foreground">{msg.enabled ? 'Ativo' : 'Inativo'}</span>
                        <button className="text-xs text-primary hover:underline">Editar</button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ─── COBRANÇA ─── */}
        {activeTab === 'cobranca' && (
          <div className="p-6 space-y-6">
            {/* Sub-tabs */}
            <div className="flex gap-1 bg-secondary p-1 rounded-xl w-fit">
              {[
                { id: 'inadimplencia' as CobrancaTab, label: 'Gestão de Inadimplência', icon: AlertTriangle },
                { id: 'checkout' as CobrancaTab, label: 'Tela de Checkout', icon: CreditCard },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setCobrancaTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                    cobrancaTab === tab.id ? 'bg-card shadow-sm font-medium' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {cobrancaTab === 'inadimplencia' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { label: 'Cartões Recusados', value: '4', color: 'text-red-600', bg: 'bg-red-50', icon: X },
                    { label: 'Valor em Aberto', value: 'R$ 1.300', color: 'text-amber-600', bg: 'bg-amber-50', icon: DollarSign },
                    { label: 'Links Reenviados (Mês)', value: '7', color: 'text-blue-600', bg: 'bg-blue-50', icon: Send },
                  ].map((s, i) => (
                    <Card key={i}>
                      <CardContent className="p-5">
                        <div className={`inline-flex p-2.5 rounded-xl ${s.bg} mb-3`}>
                          <s.icon className={`w-5 h-5 ${s.color}`} />
                        </div>
                        <p className="text-xs text-muted-foreground">{s.label}</p>
                        <p className="text-2xl font-semibold mt-1">{s.value}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Clientes com Pagamento Pendente</CardTitle>
                    <CardDescription>Assinantes com cartão recusado ou pagamento em atraso</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">Cliente</th>
                            <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">Pacote</th>
                            <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">Valor</th>
                            <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">Atraso</th>
                            <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">Cartão</th>
                            <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">Status</th>
                            <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">Ação</th>
                          </tr>
                        </thead>
                        <tbody>
                          {inadimplentes.map((row) => (
                            <tr key={row.id} className="border-b border-border hover:bg-accent transition-colors">
                              <td className="py-4 px-4">
                                <div className="flex items-center gap-2">
                                  <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center">
                                    <UserX className="w-3.5 h-3.5 text-red-600" />
                                  </div>
                                  <span className="text-sm font-medium">{row.client}</span>
                                </div>
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">{row.package}</td>
                              <td className="py-4 px-4 text-sm font-semibold">{row.value}</td>
                              <td className="py-4 px-4">
                                <span className="text-sm text-red-600 font-medium">{row.daysLate} dias</span>
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground font-mono">{row.card}</td>
                              <td className="py-4 px-4">
                                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                                  row.status === 'refused' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'
                                }`}>
                                  {row.status === 'refused' ? 'Cartão Recusado' : 'Bloqueado'}
                                </span>
                              </td>
                              <td className="py-4 px-4">
                                <Button size="sm" variant="outline" className="gap-1.5 text-primary border-primary hover:bg-primary/5">
                                  <Send className="w-3.5 h-3.5" /> Reenviar Link
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {cobrancaTab === 'checkout' && (
              <div className="max-w-lg mx-auto">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle>Adicionar Método de Pagamento</CardTitle>
                        <CardDescription>Salve seu cartão para cobrança automática dos pacotes</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    {/* Order summary */}
                    <div className="bg-accent rounded-xl p-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Pacote selecionado</span>
                        <span className="font-medium">Combo Mensal</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Serviços inclusos</span>
                        <span className="font-medium">Corte, Pigmentação, Sobrancelha</span>
                      </div>
                      <div className="border-t border-border pt-2 flex justify-between">
                        <span className="font-semibold">Total mensal</span>
                        <span className="font-bold text-primary">R$ 280,00</span>
                      </div>
                    </div>

                    {/* Card form */}
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground block mb-1.5">Número do Cartão</label>
                        <div className="relative">
                          <input
                            className="w-full h-11 px-4 pr-12 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                            placeholder="1234 5678 9012 3456"
                          />
                          <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground block mb-1.5">Nome no Cartão</label>
                        <input
                          className="w-full h-11 px-4 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                          placeholder="CARLA A SILVA"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-sm font-medium text-muted-foreground block mb-1.5">Validade</label>
                          <input
                            className="w-full h-11 px-4 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                            placeholder="MM/AA"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground block mb-1.5">CVV</label>
                          <input
                            className="w-full h-11 px-4 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                            placeholder="123"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-xl p-3">
                      <Shield className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                      <p className="text-xs text-blue-700">Seus dados são criptografados e protegidos. Processado via Stripe/Mercado Pago.</p>
                    </div>

                    <Button className="w-full h-12 text-sm gap-2">
                      <CreditCard className="w-4 h-4" /> Salvar Cartão e Assinar
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      Ao salvar, você autoriza a cobrança automática de R$ 280,00/mês. Cancele a qualquer momento.
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}

        {/* ─── CONFIGURAÇÕES ─── */}
        {activeTab === 'configuracoes' && (
          <div className="p-6 flex gap-6 min-h-[calc(100vh-120px)]">
            {/* Settings sidebar */}
            <div className="w-56 shrink-0">
              <nav className="space-y-1 sticky top-6">
                {settingsItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSettingsTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-sm ${
                      settingsTab === item.id
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-foreground hover:bg-accent'
                    }`}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    <span className="text-left">{item.label}</span>
                    {settingsTab === item.id && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
                  </button>
                ))}
              </nav>
            </div>

            {/* Settings content */}
            <div className="flex-1 min-w-0">
              {settingsTab === 'perfil' && (
                <div className="space-y-6 max-w-2xl">
                  <div>
                    <h2 className="font-semibold text-lg">Perfil do Salão</h2>
                    <p className="text-sm text-muted-foreground">Informações públicas do seu estabelecimento</p>
                  </div>
                  <Card>
                    <CardContent className="p-6 space-y-5">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-pink-700 flex items-center justify-center shadow-md">
                          <Scissors className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <Button variant="outline" size="sm">Alterar Logo</Button>
                          <p className="text-xs text-muted-foreground mt-1">PNG ou JPG até 2MB</p>
                        </div>
                      </div>
                      {[
                        { label: 'Nome do Salão', placeholder: 'Salão Elegance', type: 'text' },
                        { label: 'CNPJ / CPF', placeholder: '12.345.678/0001-90', type: 'text' },
                        { label: 'Telefone / WhatsApp', placeholder: '(11) 99999-9999', type: 'tel' },
                        { label: 'Endereço', placeholder: 'Rua das Flores, 123 — São Paulo, SP', type: 'text' },
                        { label: 'Descrição', placeholder: 'Salão especializado em coloração e tratamentos capilares...', type: 'textarea' },
                      ].map((f, i) => (
                        <div key={i}>
                          <label className="text-sm font-medium text-muted-foreground block mb-1.5">{f.label}</label>
                          {f.type === 'textarea' ? (
                            <textarea
                              className="w-full px-4 py-3 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                              rows={3}
                              placeholder={f.placeholder}
                            />
                          ) : (
                            <input
                              type={f.type}
                              className="w-full h-11 px-4 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                              placeholder={f.placeholder}
                            />
                          )}
                        </div>
                      ))}
                      <Button className="gap-2"><Check className="w-4 h-4" /> Salvar Alterações</Button>
                    </CardContent>
                  </Card>
                </div>
              )}

              {settingsTab === 'equipe' && (
                <div className="space-y-6 max-w-3xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold text-lg">Membros da Equipe</h2>
                      <p className="text-sm text-muted-foreground">Gerencie profissionais e permissões</p>
                    </div>
                    <Button className="gap-2"><Plus className="w-4 h-4" /> Adicionar Membro</Button>
                  </div>
                  <div className="space-y-3">
                    {teamMembers.map((m) => (
                      <Card key={m.id}>
                        <CardContent className="p-5">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl ${m.color} flex items-center justify-center font-semibold`}>
                              {m.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">{m.name}</p>
                              <p className="text-sm text-muted-foreground">{m.role}</p>
                              <div className="flex flex-wrap gap-1 mt-2">
                                {m.services.map((s, i) => (
                                  <span key={i} className="text-xs bg-secondary px-2 py-0.5 rounded-full">{s}</span>
                                ))}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Ativo</span>
                              <Button size="sm" variant="outline"><Edit className="w-3.5 h-3.5" /></Button>
                              <Button size="sm" variant="outline" className="text-destructive border-destructive hover:bg-destructive/10">
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {settingsTab === 'horario' && (
                <div className="space-y-6 max-w-2xl">
                  <div>
                    <h2 className="font-semibold text-lg">Horário de Funcionamento</h2>
                    <p className="text-sm text-muted-foreground">Configure os dias e horários de atendimento</p>
                  </div>
                  <Card>
                    <CardContent className="p-6 space-y-3">
                      {businessHours.map((h, i) => (
                        <div key={i} className={`flex items-center gap-4 p-3 rounded-xl ${h.active ? 'bg-accent' : 'bg-gray-50 opacity-60'}`}>
                          <button className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${h.active ? 'bg-primary' : 'bg-gray-300'}`}>
                            <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform shadow-sm ${h.active ? 'translate-x-[18px]' : 'translate-x-[2px]'}`} />
                          </button>
                          <span className="text-sm font-medium w-36">{h.day}</span>
                          {h.active ? (
                            <div className="flex items-center gap-2 flex-1">
                              <input defaultValue={h.open} className="w-20 h-8 px-2 rounded-lg border border-border bg-white text-sm text-center" />
                              <span className="text-muted-foreground text-sm">até</span>
                              <input defaultValue={h.close} className="w-20 h-8 px-2 rounded-lg border border-border bg-white text-sm text-center" />
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground">Fechado</span>
                          )}
                        </div>
                      ))}
                      <Button className="gap-2 mt-4"><Check className="w-4 h-4" /> Salvar Horários</Button>
                    </CardContent>
                  </Card>
                </div>
              )}

              {settingsTab === 'pagamento' && (
                <div className="space-y-6 max-w-2xl">
                  <div>
                    <h2 className="font-semibold text-lg">Integração de Pagamento</h2>
                    <p className="text-sm text-muted-foreground">Conecte sua conta de recebimento</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      { name: 'Stripe', desc: 'Aceite cartões internacionais e locais', status: 'connected', color: 'bg-indigo-50 border-indigo-200', icon: '💳', tag: 'Conectado' },
                      { name: 'Mercado Pago', desc: 'PIX, boleto e cartão de crédito', status: 'disconnected', color: 'bg-sky-50 border-sky-100', icon: '🏦', tag: 'Conectar' },
                    ].map((p, i) => (
                      <Card key={i} className={`border ${p.color}`}>
                        <CardContent className="p-5">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="text-2xl">{p.icon}</div>
                              <div>
                                <p className="font-semibold">{p.name}</p>
                                <p className="text-sm text-muted-foreground">{p.desc}</p>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant={p.status === 'connected' ? 'outline' : 'default'}
                              className={p.status === 'connected' ? 'border-green-300 text-green-700 hover:bg-green-50' : ''}
                            >
                              {p.status === 'connected' ? <><Check className="w-3.5 h-3.5 mr-1" />Conectado</> : 'Conectar'}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <Card>
                    <CardHeader><CardTitle>Chave PIX</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground block mb-1.5">Tipo de Chave</label>
                        <select className="w-full h-11 px-4 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30">
                          <option>CNPJ</option>
                          <option>CPF</option>
                          <option>E-mail</option>
                          <option>Telefone</option>
                          <option>Chave Aleatória</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground block mb-1.5">Chave PIX</label>
                        <input className="w-full h-11 px-4 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="12.345.678/0001-90" />
                      </div>
                      <Button className="gap-2"><Check className="w-4 h-4" /> Salvar Chave PIX</Button>
                    </CardContent>
                  </Card>
                </div>
              )}

              {settingsTab === 'assinatura' && (
                <div className="space-y-6 max-w-2xl">
                  <div>
                    <h2 className="font-semibold text-lg">Minha Assinatura BeautyFlow</h2>
                    <p className="text-sm text-muted-foreground">Gerencie o plano do seu salão no SaaS</p>
                  </div>

                  {/* Current plan */}
                  <Card className="border-primary/30 bg-gradient-to-br from-pink-50 to-white">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-xs font-medium bg-primary text-white px-3 py-1 rounded-full">Plano Atual</span>
                          <h3 className="text-2xl font-bold mt-3">Premium</h3>
                          <p className="text-muted-foreground text-sm mt-1">R$ 499,00/mês</p>
                          <p className="text-xs text-muted-foreground mt-1">Próxima cobrança: 01/06/2025 · Cartão **** 8821</p>
                        </div>
                        <div className="text-right">
                          <Zap className="w-10 h-10 text-primary mb-2 ml-auto" />
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Ativo</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 mt-5">
                        {[
                          'Agendamentos ilimitados',
                          'Clube de Assinatura',
                          'Marketing Automático',
                          'Relatórios Avançados',
                          'Suporte Prioritário',
                          'App para Clientes',
                        ].map((f, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-sm">
                            <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Other plans */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { name: 'Start', price: 'R$ 149', features: ['Até 50 agendamentos/mês', '1 profissional', 'Agenda Digital'] },
                      { name: 'Pro', price: 'R$ 299', features: ['Agendamentos ilimitados', '5 profissionais', 'Marketing Básico'] },
                      { name: 'Premium', price: 'R$ 499', current: true, features: ['Tudo do Pro', 'Clube Assinatura', 'Marketing Auto'] },
                    ].map((plan, i) => (
                      <Card key={i} className={plan.current ? 'border-primary' : ''}>
                        <CardContent className="p-4 text-center">
                          {plan.current && <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full">Atual</span>}
                          <h4 className="font-semibold mt-2">{plan.name}</h4>
                          <p className="text-lg font-bold text-primary mt-1">{plan.price}<span className="text-xs text-muted-foreground">/mês</span></p>
                          <div className="space-y-1 mt-3 text-left">
                            {plan.features.map((f, j) => (
                              <p key={j} className="text-xs text-muted-foreground flex items-center gap-1">
                                <Check className="w-3 h-3 text-primary shrink-0" />{f}
                              </p>
                            ))}
                          </div>
                          {!plan.current && (
                            <Button size="sm" variant="outline" className="w-full mt-3">Fazer Upgrade</Button>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Card>
                    <CardHeader><CardTitle>Histórico de Faturas</CardTitle></CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {[
                          { month: 'Maio 2025', value: 'R$ 499,00', status: 'Pago', date: '01/05' },
                          { month: 'Abril 2025', value: 'R$ 499,00', status: 'Pago', date: '01/04' },
                          { month: 'Março 2025', value: 'R$ 499,00', status: 'Pago', date: '01/03' },
                        ].map((inv, i) => (
                          <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-accent text-sm">
                            <span>{inv.month}</span>
                            <span className="font-medium">{inv.value}</span>
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{inv.status}</span>
                            <button className="text-primary text-xs hover:underline">Baixar</button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
