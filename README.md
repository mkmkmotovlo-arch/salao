# BeautyFlow - SaaS para Salão de Beleza

Protótipo completo de interface para um sistema de gestão de salões de beleza.

## 🎨 Características do Design

- **Paleta de Cores:**
  - Fundo: Off-white/Pink (#FDF2F8)
  - Primária: Rosa Moderno (#EC4899)
  - Texto: Cinza Escuro (#1E293B)

- **Design System:** Similar ao Shadcn UI com Tailwind CSS v4
- **Responsivo:** Mobile-first para clientes, Desktop para admins
- **Componentes:** Cards arredondados, sombras suaves, tipografia clean

## 📱 Funcionalidades por Perfil

### 1. Cliente (Mobile-First)
- ✅ Tela de Login com abas
- ✅ Home com próximos agendamentos
- ✅ Fluxo completo de agendamento (4 etapas)
  - Escolher profissional
  - Escolher serviço
  - Escolher data
  - Escolher horário
- ✅ Lista de agendamentos (próximos e histórico)

### 2. Admin do Salão (Desktop/Tablet)
- ✅ Dashboard com métricas do dia
- ✅ Gráfico de Entradas vs Saídas (Doughnut Chart)
- ✅ Agenda do dia com status
- ✅ Sidebar de navegação
- ✅ Cards de estatísticas

### 3. Super Admin (Desktop)
- ✅ Dashboard Master com métricas do SaaS
- ✅ MRR (Receita Recorrente Mensal)
- ✅ Gráfico de crescimento de assinaturas (Line Chart)
- ✅ Lista completa de salões cadastrados
- ✅ Gerenciamento de status e planos

## 🚀 Como Usar

O protótipo permite navegar entre os diferentes perfis através da tela de login:

1. **Login:** Escolha o tipo de usuário (Cliente, Salão ou Admin)
2. **Navegação:** Use os botões e menus para explorar as funcionalidades
3. **Fluxos:** Teste o agendamento completo ou visualize os dashboards

## 🛠️ Tecnologias

- React 18
- TypeScript
- Tailwind CSS v4
- Recharts (gráficos)
- Lucide React (ícones)
- Radix UI (componentes base)

## 📦 Componentes Criados

- `LoginScreen` - Tela de autenticação com abas
- `ClientHome` - Home do cliente
- `BookingFlow` - Fluxo de agendamento em 4 etapas
- `ClientAppointments` - Lista de agendamentos
- `AdminDashboard` - Dashboard do admin do salão
- `SuperAdminDashboard` - Dashboard do super admin
- Componentes UI: `Button`, `Input`, `Card`, `Badge`

---

**BeautyFlow** - Transformando a gestão de salões de beleza 💅✨
