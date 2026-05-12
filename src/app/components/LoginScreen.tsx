import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';

interface LoginScreenProps {
  onLogin: (userType: 'client' | 'admin' | 'superadmin') => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [activeTab, setActiveTab] = useState<'client' | 'admin' | 'superadmin'>('client');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    onLogin(activeTab);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-secondary/30">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center space-y-4 pb-6">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-3xl">BeautyFlow</CardTitle>
          <p className="text-muted-foreground text-sm">Bem-vinda ao seu salão digital</p>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex gap-2 p-1 bg-secondary rounded-xl">
            <button
              onClick={() => setActiveTab('client')}
              className={`flex-1 py-2.5 px-4 rounded-lg transition-all text-sm font-medium ${
                activeTab === 'client'
                  ? 'bg-white shadow-md text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sou Cliente
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`flex-1 py-2.5 px-4 rounded-lg transition-all text-sm font-medium ${
                activeTab === 'admin'
                  ? 'bg-white shadow-md text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sou Salão
            </button>
            <button
              onClick={() => setActiveTab('superadmin')}
              className={`flex-1 py-2.5 px-4 rounded-lg transition-all text-sm font-medium ${
                activeTab === 'superadmin'
                  ? 'bg-white shadow-md text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Admin
            </button>
          </div>

          <div className="space-y-4">
            <Input
              label="E-mail"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="Senha"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button onClick={handleLogin} className="w-full" size="lg">
            Entrar
          </Button>

          <div className="text-center">
            <button className="text-sm text-primary hover:underline">
              Esqueci minha senha
            </button>
          </div>

          <div className="pt-4 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              Não tem conta?{' '}
              <button className="text-primary font-medium hover:underline">
                Cadastre-se
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
