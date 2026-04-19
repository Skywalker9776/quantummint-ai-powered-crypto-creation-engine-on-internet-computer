import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Crown } from 'lucide-react';
import { useState } from 'react';

interface ModuleCardProps {
  title: string;
  description: string;
  icon: string;
  pricing?: string;
  isPremium?: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export default function ModuleCard({ title, description, icon, pricing, isPremium, onClick, disabled }: ModuleCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const borderClass = isPremium 
    ? 'border-neon-golden/50 hover:border-neon-golden hover:shadow-neon-golden' 
    : 'border-neon-green/30 hover:border-neon-green hover:shadow-neon-green';

  return (
    <Card
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative overflow-hidden bg-card/50 backdrop-blur-sm ${borderClass} transition-all duration-300 cursor-pointer hover:scale-105 holographic-overlay ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
    >
      {isPremium && (
        <div className="absolute top-2 right-2 z-10">
          <Badge className="bg-gradient-to-r from-neon-golden to-neon-green text-black font-bold px-2 py-1 text-xs shadow-neon-golden">
            <Crown className="w-3 h-3 mr-1 inline" />
            Premium
          </Badge>
        </div>
      )}
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-center">
          <img 
            src={icon} 
            alt={title} 
            className={`w-16 h-16 transition-all duration-300 ${
              isPremium 
                ? 'drop-shadow-neon-golden group-hover:drop-shadow-neon-green' 
                : 'drop-shadow-neon-green group-hover:drop-shadow-neon-golden'
            } ${isHovered ? 'scale-110 rotate-3' : ''}`}
          />
        </div>
        <div className="text-center space-y-2">
          <h3 className={`text-xl font-bold font-orbitron transition-colors ${
            isPremium 
              ? 'text-neon-golden group-hover:text-neon-green' 
              : 'text-neon-green group-hover:text-neon-golden'
          }`}>
            {title}
          </h3>
          <p className="text-sm text-muted-foreground">{description}</p>
          {pricing && (
            <Badge variant="outline" className={`mt-2 text-xs ${
              isPremium 
                ? 'border-neon-golden/50 text-neon-golden' 
                : 'border-neon-green/50 text-neon-green'
            }`}>
              {pricing}
            </Badge>
          )}
        </div>
      </div>
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${
        isPremium 
          ? 'bg-gradient-to-br from-neon-golden/5 to-neon-green/5' 
          : 'bg-gradient-to-br from-neon-green/5 to-neon-golden/5'
      }`} />
      
      {/* Neon spectrum refraction effect on hover */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-golden/20 to-transparent animate-gradient" 
               style={{ backgroundSize: '200% 100%' }} />
        </div>
      )}
    </Card>
  );
}
