import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Loader2, TrendingUp, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function TokenEconomySimulator() {
  const [projectName, setProjectName] = useState('');
  const [totalSupply, setTotalSupply] = useState('');
  const [initialPrice, setInitialPrice] = useState('');
  const [marketCondition, setMarketCondition] = useState('neutral');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async () => {
    if (!projectName || !totalSupply || !initialPrice) {
      alert('Please fill in all required fields');
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setResult({
      projectName,
      totalSupply,
      initialPrice,
      marketCondition,
      predictions: {
        month1: { supply: totalSupply, demand: 'High', liquidity: 'Growing', price: parseFloat(initialPrice) * 1.2 },
        month3: { supply: totalSupply, demand: 'Moderate', liquidity: 'Stable', price: parseFloat(initialPrice) * 1.5 },
        month6: { supply: totalSupply, demand: 'High', liquidity: 'Strong', price: parseFloat(initialPrice) * 2.1 },
        year1: { supply: totalSupply, demand: 'Very High', liquidity: 'Excellent', price: parseFloat(initialPrice) * 3.5 },
      },
      scenarios: [
        { name: 'Bull Market', priceMultiplier: 5.2, probability: '35%' },
        { name: 'Bear Market', priceMultiplier: 0.6, probability: '25%' },
        { name: 'Stable Growth', priceMultiplier: 2.8, probability: '40%' },
      ],
    });
    
    setIsGenerating(false);
  };

  const handleDownload = () => {
    alert('PDF download functionality - simulation report generated');
  };

  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <img 
            src="/assets/generated/token-economy-simulator-icon-transparent.dim_64x64.png" 
            alt="Token Economy Simulator" 
            className="w-20 h-20 mx-auto drop-shadow-neon-golden"
          />
          <h1 className="text-5xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-neon-golden to-neon-green">
            AI Token Economy Simulator
          </h1>
          <p className="text-xl text-muted-foreground">
            Predict future token supply, demand, and liquidity scenarios using market simulation
          </p>
          <Badge className="bg-neon-green/20 text-neon-green border-neon-green/50">
            <TrendingUp className="w-4 h-4 mr-2 inline" />
            Smart Caching & Instant Regenerate
          </Badge>
        </div>

        <Card className="p-8 bg-card/50 backdrop-blur-sm border-neon-golden/30 holographic-overlay">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="projectName" className="text-neon-golden font-orbitron">Project Name *</Label>
              <Input
                id="projectName"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="Enter your project name"
                className="bg-background/50 border-neon-golden/30 focus:border-neon-golden"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="totalSupply" className="text-neon-golden font-orbitron">Total Supply *</Label>
                <Input
                  id="totalSupply"
                  value={totalSupply}
                  onChange={(e) => setTotalSupply(e.target.value)}
                  placeholder="e.g., 1000000000"
                  className="bg-background/50 border-neon-golden/30 focus:border-neon-golden"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="initialPrice" className="text-neon-golden font-orbitron">Initial Price (USD) *</Label>
                <Input
                  id="initialPrice"
                  value={initialPrice}
                  onChange={(e) => setInitialPrice(e.target.value)}
                  placeholder="e.g., 0.01"
                  className="bg-background/50 border-neon-golden/30 focus:border-neon-golden"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="marketCondition" className="text-neon-golden font-orbitron">Market Condition</Label>
              <select
                id="marketCondition"
                value={marketCondition}
                onChange={(e) => setMarketCondition(e.target.value)}
                className="w-full px-3 py-2 bg-background/50 border border-neon-golden/30 rounded-md focus:border-neon-golden focus:outline-none text-foreground"
              >
                <option value="bullish">Bullish</option>
                <option value="neutral">Neutral</option>
                <option value="bearish">Bearish</option>
              </select>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-gradient-to-r from-neon-golden to-neon-green text-black font-bold hover:shadow-neon-golden transition-all"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Simulating Economy...
                </>
              ) : (
                'Generate Simulation'
              )}
            </Button>
          </div>
        </Card>

        {result && (
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-neon-green/30 holographic-overlay space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold font-orbitron text-neon-green">Simulation Results</h2>
              <Button onClick={handleDownload} variant="outline" className="border-neon-green/50 text-neon-green hover:bg-neon-green/10">
                <Download className="mr-2 h-4 w-4" />
                Download Report
              </Button>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-neon-golden font-orbitron">Price Predictions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(result.predictions).map(([period, data]: [string, any]) => (
                  <Card key={period} className="p-4 bg-background/30 border-neon-golden/20">
                    <h4 className="font-bold text-neon-golden mb-2">{period.replace('month', 'Month ').replace('year', 'Year ')}</h4>
                    <div className="space-y-1 text-sm">
                      <p><span className="text-muted-foreground">Demand:</span> <span className="text-neon-green">{data.demand}</span></p>
                      <p><span className="text-muted-foreground">Liquidity:</span> <span className="text-neon-green">{data.liquidity}</span></p>
                      <p><span className="text-muted-foreground">Price:</span> <span className="text-neon-golden font-bold">${data.price.toFixed(4)}</span></p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-neon-golden font-orbitron">Market Scenarios</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {result.scenarios.map((scenario: any) => (
                  <Card key={scenario.name} className="p-4 bg-background/30 border-neon-green/20">
                    <h4 className="font-bold text-neon-green mb-2">{scenario.name}</h4>
                    <div className="space-y-1 text-sm">
                      <p><span className="text-muted-foreground">Multiplier:</span> <span className="text-neon-golden">{scenario.priceMultiplier}x</span></p>
                      <p><span className="text-muted-foreground">Probability:</span> <span className="text-neon-green">{scenario.probability}</span></p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
