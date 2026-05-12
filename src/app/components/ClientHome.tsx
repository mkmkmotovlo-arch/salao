import { Calendar, Clock, Sparkles, User } from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';

interface ClientHomeProps {
  onNavigate: (screen: 'booking' | 'appointments') => void;
  onLogout: () => void;
}

export function ClientHome({ onNavigate, onLogout }: ClientHomeProps) {
  const upcomingAppointments = [
    { id: 1, service: 'Corte + Escova', professional: 'Carla Silva', date: '15 Mai', time: '14:00' },
    { id: 2, service: 'Manicure', professional: 'Ana Santos', date: '18 Mai', time: '10:30' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-white border-b border-border shadow-sm">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-semibold">BeautyFlow</h1>
              <p className="text-xs text-muted-foreground">Olá, Maria!</p>
            </div>
          </div>
          <button onClick={onLogout} className="p-2 hover:bg-accent rounded-full transition-colors">
            <User className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-6 text-white shadow-lg">
          <h2 className="text-xl font-semibold mb-2">Pronta para se cuidar?</h2>
          <p className="text-white/90 text-sm mb-6">Agende seu próximo horário de beleza</p>
          <Button
            onClick={() => onNavigate('booking')}
            variant="secondary"
            size="lg"
            className="w-full bg-white text-primary hover:bg-white/90"
          >
            <Calendar className="w-5 h-5" />
            Novo Agendamento
          </Button>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">Próximos Agendamentos</h3>
            <button
              onClick={() => onNavigate('appointments')}
              className="text-sm text-primary hover:underline"
            >
              Ver todos
            </button>
          </div>

          <div className="space-y-3">
            {upcomingAppointments.map((apt) => (
              <Card key={apt.id} className="border-l-4 border-l-primary">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">{apt.service}</p>
                      <p className="text-sm text-muted-foreground">{apt.professional}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-primary">{apt.date}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                        <Clock className="w-3 h-3" />
                        {apt.time}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-secondary/50 border-0 hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm font-medium">Histórico</p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/50 border-0 hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <User className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm font-medium">Meu Perfil</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
