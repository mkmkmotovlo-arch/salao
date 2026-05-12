import { useState } from 'react';
import {
  Building2, DollarSign, Home, LogOut, Settings, TrendingUp, Users,
  Check, X, Shield, AlertCircle, Ban, ChevronUp, ChevronDown,
  BarChart2, CreditCard, Bell, Search, Filter, Download, Eye,
  RefreshCw, Zap, Star, ArrowUp, ArrowDown
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, AreaChart, Area, BarChart, Bar
} from 'recharts';

interface SuperAdminDashboardProps {
  onLogout: () => void;
}

type SuperAdminTab = 'overview' | 'faturamento' | 'assinantes' | 'saloes' | 'configuracoes';

const navItems = [
  { id: 'overview' as SuperAdminTab, label: 'Visão Geral', icon: Home },
  { id: 'faturamento' as SuperAdminTab, label: 'Faturamento', icon: BarChart2 },
  { id: 'assinantes' as SuperAdminTab, label: 'Assinantes', icon: Users },
  { id: 'saloes' as SuperAdminTab, label: 'Salões Cadastrados', icon: Building2 },
  { id: 'configuracoes' as SuperAdminTab, label: 'Configurações', icon: Settings },
];

export function SuperAdminDashboard({ onLogout }: SuperAdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<SuperAdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const mrrData = [
    { month: 'Nov/24', mrr: 16200, novos: 4, churn: 1 },
    { month: 'Dez/24', mrr: 17800, novos: 5, churn: 2 },
    { month: 'Jan/25', mrr: 18400, novos: 3, churn: 1 },
    { month: 'Fev/25', mrr: 20100, novos: 6, churn: 1 },
    { month: 'Mar/25', mrr: 22500, novos: 7, churn: 2 },
    { month: 'Abr/25', mrr: 24500, novos: 8, churn: 1 },
    { month: 'Mai/25', mrr: 26800, novos: 9, churn: 2 },
  ];

  const growthData = [
    { month: 'Nov', assinaturas: 38, cancelamentos: 1 },
    { month: 'Dez', assinaturas: 42, cancelamentos: 2 },
    { month: 'Jan', assinaturas: 43, cancelamentos: 1 },
    { month: 'Fev', assinaturas: 45, cancelamentos: 1 },
    { month: 'Mar', assinaturas: 46, cancelamentos: 2 },
    { month: 'Abr', assinaturas: 48, cancelamentos: 1 },
    { month: 'Mai', assinaturas: 54, cancelamentos: 2 },
  ];

  const planDistribution = [
    { plan: 'Start', count: 18, color: '#94A3B8', revenue: 'R$ 2.682' },
    { plan: 'Pro', count: 22, color: '#8B5CF6', revenue: 'R$ 6.578' },
    { plan: 'Premium', count: 14, color: '#EC4899', revenue: 'R$ 6.986' },
  ];

  const salons = [
    { id: 1, name: 'Salão Elegance', owner: 'Carla Silva', plan: 'Premium', billingStatus: 'paid', clients: 147, mrr: 499, since: 'Jan 2024', city: 'São Paulo' },
    { id: 2, name: 'Beauty Studio', owner: 'Ana Costa', plan: 'Pro', billingStatus: 'paid', clients: 89, mrr: 299, since: 'Mar 2024', city: 'Campinas' },
    { id: 3, name: 'Espaço Beleza', owner: 'Julia Oliveira', plan: 'Premium', billingStatus: 'paid', clients: 203, mrr: 499, since: 'Ago 2023', city: 'Rio de Janeiro' },
    { id: 4, name: 'Studio Glamour', owner: 'Patricia Santos', plan: 'Premium', billingStatus: 'overdue', clients: 156, mrr: 499, since: 'Nov 2023', city: 'Belo Horizonte' },
    { id: 5, name: 'Salão Chic', owner: 'Fernanda Lima', plan: 'Start', billingStatus: 'cancelled', clients: 45, mrr: 149, since: 'Mai 2024', city: 'Brasília' },
    { id: 6, name: 'Bella Capelli', owner: 'Mariana Luz', plan: 'Pro', billingStatus: 'paid', clients: 112, mrr: 299, since: 'Jun 2024', city: 'Porto Alegre' },
    { id: 7, name: 'Arte Capilar', owner: 'Simone Ramos', plan: 'Start', billingStatus: 'paid', clients: 67, mrr: 149, since: 'Set 2024', city: 'Fortaleza' },
    { id: 8, name: 'Glamour Hair', owner: 'Tânia Melo', plan: 'Pro', billingStatus: 'overdue', clients: 93, mrr: 299, since: 'Out 2024', city: 'Salvador' },
  ];

  const filteredSalons = salons.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.owner.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalMRR = salons.filter(s => s.billingStatus === 'paid').reduce((a, s) => a + s.mrr, 0);
  const totalOverdue = salons.filter(s => s.billingStatus === 'overdue').length;
  const totalActive = salons.filter(s => s.billingStatus === 'paid').length;

  const billingStatusMap = {
    paid: { label: 'Pago', color: 'bg-green-100 text-green-700', icon: Check },
    overdue: { label: 'Atrasado', color: 'bg-amber-100 text-amber-700', icon: AlertCircle },
    cancelled: { label: 'Cancelado', color: 'bg-red-100 text-red-700', icon: X },
  };

  const planColorMap: Record<string, string> = {
    Start: 'bg-slate-100 text-slate-700',
    Pro: 'bg-purple-100 text-purple-700',
    Premium: 'bg-pink-100 text-pink-700',
  };

  const recentActivity = [
    { text: 'Novo salão cadastrado: Bella Nails (Porto Alegre)', time: '2h atrás', type: 'new' },
    { text: 'Pagamento recusado: Studio Glamour — R$ 499', time: '4h atrás', type: 'error' },
    { text: 'Upgrade de plano: Arte Capilar (Start → Pro)', time: '1d atrás', type: 'upgrade' },
    { text: 'Cancelamento: Salão Chic (motivo: custo)', time: '2d atrás', type: 'cancel' },
    { text: 'Novo salão cadastrado: Glamour Hair (Salvador)', time: '3d atrás', type: 'new' },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border flex flex-col shrink-0">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-pink-700 rounded-xl flex items-center justify-center shadow-md">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-sm">BeautyFlow</h2>
              <p className="text-xs text-muted-foreground">Super Admin</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm ${
                activeTab === item.id ? 'bg-primary text-white shadow-sm' : 'hover:bg-accent text-foreground'
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
              {item.id === 'assinantes' && totalOverdue > 0 && (
                <span className="ml-auto bg-amber-100 text-amber-700 text-xs px-2 py-0.5 rounded-full">{totalOverdue}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border space-y-1">
          <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-accent">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white text-xs font-semibold">SA</span>
            </div>
            <div>
              <p className="text-xs font-medium">Super Admin</p>
              <p className="text-xs text-muted-foreground">Acesso Total</p>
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

      {/* Main */}
      <main className="flex-1 overflow-auto min-w-0">
        {/* Header */}
        <header className="bg-card border-b border-border px-6 py-4 sticky top-0 z-40">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold">
                {navItems.find(n => n.id === activeTab)?.label}
              </h1>
              <p className="text-xs text-muted-foreground">BeautyFlow SaaS · Painel Master</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="relative p-2 rounded-xl hover:bg-accent transition-colors">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full"></span>
              </button>
              <Button variant="outline" size="sm" className="gap-1.5">
                <Download className="w-4 h-4" /> Exportar
              </Button>
            </div>
          </div>
        </header>

        {/* ─── VISÃO GERAL ─── */}
        {activeTab === 'overview' && (
          <div className="p-6 space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: 'MRR', value: `R$ ${totalMRR.toLocaleString('pt-BR')}`, change: '+9.4%', up: true, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
                { title: 'Salões Ativos', value: `${totalActive}`, change: '+4 este mês', up: true, icon: Building2, color: 'text-primary', bg: 'bg-pink-50' },
                { title: 'Novos Cadastros', value: '9', change: '+3 vs mês ant.', up: true, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
                { title: 'Inadimplentes', value: `${totalOverdue}`, change: 'Atenção', up: false, icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
              ].map((stat, i) => (
                <Card key={i}>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-2.5 rounded-xl ${stat.bg}`}>
                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <span className={`flex items-center gap-0.5 text-xs font-medium ${stat.up ? 'text-green-600' : 'text-amber-600'}`}>
                        {stat.up ? <ArrowUp className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-semibold mt-1">{stat.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* MRR Chart */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Crescimento do MRR</CardTitle>
                  <CardDescription>Receita mensal recorrente dos últimos 7 meses</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={230}>
                    <AreaChart data={mrrData}>
                      <defs>
                        <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#EC4899" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#EC4899" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F3E8F5" />
                      <XAxis dataKey="month" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                      <YAxis stroke="#94A3B8" tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                      <Tooltip formatter={(v: number) => `R$ ${v.toLocaleString('pt-BR')}`} />
                      <Area type="monotone" dataKey="mrr" name="MRR" stroke="#EC4899" strokeWidth={3} fill="url(#mrrGrad)" dot={{ fill: '#EC4899', r: 4 }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Plan distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Planos Ativos</CardTitle>
                  <CardDescription>Distribuição por plano</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {planDistribution.map((p, i) => (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium">{p.plan}</span>
                          <span className="text-sm text-muted-foreground">{p.count} salões</span>
                        </div>
                        <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-2 rounded-full transition-all"
                            style={{ width: `${(p.count / 54) * 100}%`, backgroundColor: p.color }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{p.revenue}/mês</p>
                      </div>
                    ))}
                    <div className="pt-4 border-t border-border">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">MRR Total</span>
                        <span className="font-bold text-primary">R$ {totalMRR.toLocaleString('pt-BR')}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Activity + Quick salons */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader><CardTitle>Atividade Recente</CardTitle></CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivity.map((act, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-accent">
                        <div className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${
                          act.type === 'new' ? 'bg-green-500' :
                          act.type === 'error' ? 'bg-red-500' :
                          act.type === 'upgrade' ? 'bg-primary' : 'bg-gray-400'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm">{act.text}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{act.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Top Salões por Receita</CardTitle>
                    <Button size="sm" variant="ghost" onClick={() => setActiveTab('saloes')}>
                      Ver todos <ChevronDown className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {salons
                      .filter(s => s.billingStatus === 'paid')
                      .sort((a, b) => b.mrr - a.mrr)
                      .slice(0, 5)
                      .map((salon, i) => (
                      <div key={salon.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent transition-colors">
                        <span className="text-sm font-bold text-muted-foreground w-5">#{i + 1}</span>
                        <div className="w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center">
                          <Building2 className="w-4 h-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{salon.name}</p>
                          <p className="text-xs text-muted-foreground">{salon.city}</p>
                        </div>
                        <span className="text-sm font-semibold text-primary shrink-0">
                          R$ {salon.mrr.toLocaleString('pt-BR')}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* ─── FATURAMENTO ─── */}
        {activeTab === 'faturamento' && (
          <div className="p-6 space-y-6">
            {/* MRR KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'MRR Atual', value: 'R$ 26.800', sub: '+9.4% vs mês ant.', color: 'text-green-600', bg: 'bg-green-50', icon: DollarSign },
                { label: 'ARR Estimado', value: 'R$ 321.600', sub: 'Projeção anual', color: 'text-blue-600', bg: 'bg-blue-50', icon: TrendingUp },
                { label: 'Novo MRR', value: 'R$ 4.491', sub: '+9 novos assinantes', color: 'text-primary', bg: 'bg-pink-50', icon: ArrowUp },
                { label: 'Churn MRR', value: 'R$ 948', sub: '2 cancelamentos', color: 'text-red-600', bg: 'bg-red-50', icon: ArrowDown },
              ].map((s, i) => (
                <Card key={i}>
                  <CardContent className="p-5">
                    <div className={`inline-flex p-2.5 rounded-xl ${s.bg} mb-3`}>
                      <s.icon className={`w-5 h-5 ${s.color}`} />
                    </div>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                    <p className="text-2xl font-semibold mt-1">{s.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{s.sub}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Growth chart */}
            <Card>
              <CardHeader>
                <CardTitle>Evolução do MRR por Mês</CardTitle>
                <CardDescription>Receita mensal recorrente acumulada</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={mrrData}>
                    <defs>
                      <linearGradient id="mrrFull" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#EC4899" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#EC4899" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3E8F5" />
                    <XAxis dataKey="month" stroke="#94A3B8" tick={{ fontSize: 12 }} />
                    <YAxis stroke="#94A3B8" tick={{ fontSize: 12 }} tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip formatter={(v: number) => `R$ ${v.toLocaleString('pt-BR')}`} />
                    <Legend />
                    <Area type="monotone" dataKey="mrr" name="MRR" stroke="#EC4899" strokeWidth={3} fill="url(#mrrFull)" dot={{ fill: '#EC4899', r: 5 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* New vs Churn */}
              <Card>
                <CardHeader>
                  <CardTitle>Novos Assinantes vs Cancelamentos</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={growthData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F3E8F5" />
                      <XAxis dataKey="month" stroke="#94A3B8" tick={{ fontSize: 12 }} />
                      <YAxis stroke="#94A3B8" tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="assinaturas" name="Assinaturas Ativas" fill="#EC4899" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="cancelamentos" name="Cancelamentos" fill="#EF4444" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Revenue breakdown */}
              <Card>
                <CardHeader><CardTitle>Receita por Plano</CardTitle></CardHeader>
                <CardContent>
                  <div className="space-y-4 mt-2">
                    {planDistribution.map((p, i) => (
                      <div key={i} className="p-4 rounded-xl border border-border">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                            <span className="font-medium">Plano {p.plan}</span>
                          </div>
                          <span className="font-bold">{p.revenue}/mês</span>
                        </div>
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>{p.count} salões ativos</span>
                          <span>{Math.round((p.count / 54) * 100)}% da base</span>
                        </div>
                        <div className="w-full h-1.5 bg-secondary rounded-full mt-2 overflow-hidden">
                          <div className="h-1.5 rounded-full" style={{ width: `${(p.count / 54) * 100}%`, backgroundColor: p.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* ─── ASSINANTES ─── */}
        {activeTab === 'assinantes' && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Assinantes', value: '54', icon: Users, color: 'text-primary', bg: 'bg-pink-50' },
                { label: 'Em dia', value: `${totalActive}`, icon: Check, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Atrasados', value: `${totalOverdue}`, icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
                { label: 'Cancelados (mês)', value: '2', icon: X, color: 'text-red-600', bg: 'bg-red-50' },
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
                <div className="flex items-start justify-between flex-wrap gap-3">
                  <div>
                    <CardTitle>Controle de Assinantes</CardTitle>
                    <CardDescription>Gerencie planos e status de cobrança automática</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        className="pl-9 pr-4 h-9 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 w-52"
                        placeholder="Buscar salão..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <Filter className="w-4 h-4" /> Filtrar
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        {['Salão', 'Proprietária', 'Plano', 'Cobrança Automática', 'MRR', 'Desde', 'Ações'].map(h => (
                          <th key={h} className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredSalons.map((salon) => {
                        const billing = billingStatusMap[salon.billingStatus as keyof typeof billingStatusMap];
                        const BillingIcon = billing.icon;
                        return (
                          <tr key={salon.id} className="border-b border-border hover:bg-accent transition-colors">
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                                  <Building2 className="w-4 h-4 text-primary" />
                                </div>
                                <div>
                                  <span className="text-sm font-medium block">{salon.name}</span>
                                  <span className="text-xs text-muted-foreground">{salon.city}</span>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-sm text-muted-foreground">{salon.owner}</td>
                            <td className="py-4 px-4">
                              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${planColorMap[salon.plan]}`}>
                                {salon.plan}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium ${billing.color}`}>
                                <BillingIcon className="w-3 h-3" />
                                {billing.label}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-sm font-semibold">R$ {salon.mrr}</td>
                            <td className="py-4 px-4 text-sm text-muted-foreground">{salon.since}</td>
                            <td className="py-4 px-4">
                              <div className="flex gap-1.5">
                                <Button size="sm" variant="outline" className="gap-1"><Eye className="w-3.5 h-3.5" /></Button>
                                {salon.billingStatus === 'overdue' && (
                                  <Button size="sm" variant="outline" className="gap-1 text-amber-700 border-amber-300 hover:bg-amber-50">
                                    <RefreshCw className="w-3.5 h-3.5" /> Cobrar
                                  </Button>
                                )}
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="gap-1 text-red-600 border-red-200 hover:bg-red-50"
                                >
                                  <Ban className="w-3.5 h-3.5" /> Suspender
                                </Button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ─── SALÕES ─── */}
        {activeTab === 'saloes' && (
          <div className="p-6 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between flex-wrap gap-3">
                  <div>
                    <CardTitle>Salões Cadastrados</CardTitle>
                    <CardDescription>{salons.length} salões na plataforma</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        className="pl-9 pr-4 h-9 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 w-52"
                        placeholder="Buscar..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <Download className="w-4 h-4" /> Exportar
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        {['Salão', 'Proprietária', 'Cidade', 'Plano', 'Clientes', 'MRR', 'Status', 'Ações'].map(h => (
                          <th key={h} className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredSalons.map((salon) => {
                        const billing = billingStatusMap[salon.billingStatus as keyof typeof billingStatusMap];
                        return (
                          <tr key={salon.id} className="border-b border-border hover:bg-accent transition-colors">
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                                  <Building2 className="w-4 h-4 text-primary" />
                                </div>
                                <span className="text-sm font-medium">{salon.name}</span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-sm text-muted-foreground">{salon.owner}</td>
                            <td className="py-4 px-4 text-sm text-muted-foreground">{salon.city}</td>
                            <td className="py-4 px-4">
                              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${planColorMap[salon.plan]}`}>
                                {salon.plan}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-sm text-muted-foreground">{salon.clients}</td>
                            <td className="py-4 px-4 text-sm font-semibold">R$ {salon.mrr}</td>
                            <td className="py-4 px-4">
                              <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${billing.color}`}>
                                {billing.label}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex gap-1.5">
                                <Button size="sm" variant="outline">Gerenciar</Button>
                                <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                                  <Ban className="w-3.5 h-3.5" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ─── CONFIGURAÇÕES ─── */}
        {activeTab === 'configuracoes' && (
          <div className="p-6 max-w-2xl space-y-6">
            <h2 className="font-semibold text-lg">Configurações Globais</h2>
            <div className="space-y-4">
              {[
                { title: 'Planos e Preços', desc: 'Gerencie os planos Start, Pro e Premium do SaaS', icon: Star, color: 'bg-primary/10 text-primary' },
                { title: 'Notificações', desc: 'Configure alertas de novos cadastros, churn e pagamentos', icon: Bell, color: 'bg-blue-100 text-blue-600' },
                { title: 'Segurança', desc: 'Autenticação, 2FA e permissões de acesso', icon: Shield, color: 'bg-green-100 text-green-600' },
                { title: 'Integrações', desc: 'Stripe, Mercado Pago, Twilio (WhatsApp)', icon: Zap, color: 'bg-amber-100 text-amber-600' },
              ].map((item, i) => (
                <Card key={i} className="cursor-pointer hover:border-primary/30 transition-colors">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl ${item.color}`}>
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                      <ChevronDown className="w-4 h-4 text-muted-foreground rotate-[-90deg]" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
