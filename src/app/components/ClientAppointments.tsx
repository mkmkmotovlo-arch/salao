import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Card, CardContent } from './ui/Card';
import { Button } from './ui/Button';

interface ClientAppointmentsProps {
  onBack: () => void;
}

export function ClientAppointments({ onBack }: ClientAppointmentsProps) {
  const upcomingAppointments = [
    { id: 1, service: 'Corte + Escova', professional: 'Carla Silva', date: '15 Mai 2026', time: '14:00', status: 'confirmed' },
    { id: 2, service: 'Manicure', professional: 'Ana Santos', date: '18 Mai 2026', time: '10:30', status: 'confirmed' },
  ];

  const pastAppointments = [
    { id: 3, service: 'Coloração', professional: 'Carla Silva', date: '05 Mai 2026', time: '15:00', status: 'completed' },
    { id: 4, service: 'Design de Sobrancelhas', professional: 'Julia Oliveira', date: '28 Abr 2026', time: '11:00', status: 'completed' },
    { id: 5, service: 'Manicure + Pedicure', professional: 'Ana Santos', date: '20 Abr 2026', time: '14:30', status: 'completed' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-white border-b border-border shadow-sm">
        <div className="p-4 flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-accent rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold text-lg">Meus Agendamentos</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div>
          <h2 className="font-semibold mb-3">Próximos</h2>
          <div className="space-y-3">
            {upcomingAppointments.map((apt) => (
              <Card key={apt.id} className="border-l-4 border-l-primary">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="space-y-1">
                      <p className="font-medium">{apt.service}</p>
                      <p className="text-sm text-muted-foreground">{apt.professional}</p>
                    </div>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                      Confirmado
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {apt.date}
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {apt.time}
                    </div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      Reagendar
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1 text-destructive">
                      Cancelar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-3 text-muted-foreground">Histórico</h2>
          <div className="space-y-3">
            {pastAppointments.map((apt) => (
              <Card key={apt.id} className="opacity-75">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="space-y-1">
                      <p className="font-medium">{apt.service}</p>
                      <p className="text-sm text-muted-foreground">{apt.professional}</p>
                    </div>
                    <span className="text-xs bg-secondary text-foreground px-2 py-1 rounded-full">
                      Concluído
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {apt.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {apt.time}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
