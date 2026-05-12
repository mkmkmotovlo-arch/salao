import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardContent } from './ui/Card';

interface BookingFlowProps {
  onBack: () => void;
}

export function BookingFlow({ onBack }: BookingFlowProps) {
  const [step, setStep] = useState(1);
  const [selectedProfessional, setSelectedProfessional] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const professionals = [
    { id: 1, name: 'Carla Silva', specialty: 'Cabelo & Maquiagem', avatar: '👩🏻' },
    { id: 2, name: 'Ana Santos', specialty: 'Manicure & Pedicure', avatar: '👩🏽' },
    { id: 3, name: 'Julia Oliveira', specialty: 'Estética Facial', avatar: '👩🏼' },
  ];

  const services = [
    { id: 1, name: 'Corte Feminino', duration: '45min', price: 'R$ 80' },
    { id: 2, name: 'Escova', duration: '30min', price: 'R$ 50' },
    { id: 3, name: 'Coloração', duration: '2h', price: 'R$ 180' },
    { id: 4, name: 'Manicure', duration: '45min', price: 'R$ 40' },
    { id: 5, name: 'Pedicure', duration: '45min', price: 'R$ 45' },
    { id: 6, name: 'Design de Sobrancelhas', duration: '30min', price: 'R$ 35' },
  ];

  const dates = ['Qua, 14 Mai', 'Qui, 15 Mai', 'Sex, 16 Mai', 'Sáb, 17 Mai', 'Seg, 19 Mai'];
  const times = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else {
      alert('Agendamento confirmado! 🎉');
      onBack();
    }
  };

  const canProceed = () => {
    if (step === 1) return selectedProfessional !== null;
    if (step === 2) return selectedService !== null;
    if (step === 3) return selectedDate !== null;
    if (step === 4) return selectedTime !== null;
    return false;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-white border-b border-border shadow-sm">
        <div className="p-4 flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-accent rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="font-semibold">Novo Agendamento</h1>
            <p className="text-xs text-muted-foreground">Passo {step} de 4</p>
          </div>
        </div>
        <div className="h-1 bg-secondary">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      <div className="p-4 space-y-4">
        {step === 1 && (
          <>
            <h2 className="text-xl font-semibold mb-4">Escolha a Profissional</h2>
            <div className="space-y-3">
              {professionals.map((prof) => (
                <Card
                  key={prof.id}
                  onClick={() => setSelectedProfessional(prof.id)}
                  className={`cursor-pointer transition-all ${
                    selectedProfessional === prof.id
                      ? 'border-2 border-primary shadow-md'
                      : 'hover:shadow-md'
                  }`}
                >
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="text-4xl">{prof.avatar}</div>
                    <div className="flex-1">
                      <p className="font-medium">{prof.name}</p>
                      <p className="text-sm text-muted-foreground">{prof.specialty}</p>
                    </div>
                    {selectedProfessional === prof.id && (
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-xl font-semibold mb-4">Escolha o Serviço</h2>
            <div className="space-y-3">
              {services.map((service) => (
                <Card
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  className={`cursor-pointer transition-all ${
                    selectedService === service.id
                      ? 'border-2 border-primary shadow-md'
                      : 'hover:shadow-md'
                  }`}
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium">{service.name}</p>
                      <p className="text-sm text-muted-foreground">{service.duration}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">{service.price}</p>
                    </div>
                    {selectedService === service.id && (
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center ml-3">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="text-xl font-semibold mb-4">Escolha a Data</h2>
            <div className="grid grid-cols-2 gap-3">
              {dates.map((date) => (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedDate === date
                      ? 'border-primary bg-primary/5 shadow-md'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <p className={`font-medium ${selectedDate === date ? 'text-primary' : ''}`}>
                    {date}
                  </p>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <h2 className="text-xl font-semibold mb-4">Escolha o Horário</h2>
            <div className="grid grid-cols-3 gap-3">
              {times.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 rounded-xl border-2 transition-all ${
                    selectedTime === time
                      ? 'border-primary bg-primary text-white shadow-md'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <p className="font-medium">{time}</p>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        <Button
          onClick={handleNext}
          disabled={!canProceed()}
          className="w-full"
          size="lg"
        >
          {step === 4 ? 'Confirmar Agendamento' : 'Continuar'}
        </Button>
      </div>
    </div>
  );
}
