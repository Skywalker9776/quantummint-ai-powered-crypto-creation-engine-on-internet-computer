import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Wallet, Home, Settings as SettingsIcon, Sparkles } from 'lucide-react';
import type { Page } from '../App';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();

  const isAuthenticated = !!identity;
  const disabled = loginStatus === 'logging-in';
  const buttonText = loginStatus === 'logging-in' ? 'Connecting...' : isAuthenticated ? 'Disconnect' : 'Free Login';

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: any) {
        console.error('Login error:', error);
        if (error.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  return (
    <header className="relative z-20 border-b border-neon-golden/20 bg-black/95 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate(isAuthenticated ? 'dashboard' : 'landing')}
            className="flex items-center gap-3 group transition-all duration-300 hover:scale-105"
          >
            <img 
              src="/assets/generated/quantummint-golden-logo-transparent.dim_200x200.png" 
              alt="QuantumMint Logo" 
              className="h-12 w-12 drop-shadow-neon-golden"
            />
            <div className="text-left">
              <h1 className="text-2xl font-bold text-neon-golden font-orbitron tracking-wider group-hover:text-neon-green transition-colors">
                QuantumMint
              </h1>
              <p className="text-xs text-neon-green font-medium">AI-Powered Crypto Creation Engine</p>
            </div>
          </button>

          <div className="flex items-center gap-3">
            {isAuthenticated && (
              <>
                <Button
                  onClick={() => onNavigate('dashboard')}
                  variant="ghost"
                  size="sm"
                  className={`text-base ${currentPage === 'dashboard' ? 'text-neon-golden' : 'text-muted-foreground hover:text-neon-golden'}`}
                >
                  <Home className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
                <Button
                  onClick={() => onNavigate('wallet')}
                  variant="ghost"
                  size="sm"
                  className={`text-base ${currentPage === 'wallet' ? 'text-neon-green' : 'text-muted-foreground hover:text-neon-green'}`}
                >
                  <Wallet className="w-4 h-4 mr-2" />
                  Wallet
                </Button>
                <Button
                  onClick={() => onNavigate('settings')}
                  variant="ghost"
                  size="sm"
                  className={`text-base ${currentPage === 'settings' ? 'text-dark-green' : 'text-muted-foreground hover:text-dark-green'}`}
                >
                  <SettingsIcon className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </>
            )}
            <Button
              onClick={handleAuth}
              disabled={disabled}
              className="relative overflow-hidden bg-gradient-to-r from-neon-golden to-neon-green text-black font-bold px-6 py-2 rounded-lg hover:shadow-neon-golden transition-all duration-300 hover:scale-105 disabled:opacity-50"
            >
              {isAuthenticated ? (
                <>
                  <Zap className="w-4 h-4 mr-2 inline" />
                  {buttonText}
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2 inline" />
                  {buttonText}
                  <Badge className="ml-2 bg-neon-green/20 text-neon-green border-neon-green/50 text-xs px-2 py-0.5">
                    FREE
                  </Badge>
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
