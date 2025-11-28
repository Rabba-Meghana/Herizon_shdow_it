import { Shield, Search, AlertTriangle, TrendingUp, FileWarning, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const Index = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background with blur effect */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(8px) brightness(0.4)',
        }}
      />
      
      {/* Cyber grid overlay */}
      <div className="absolute inset-0 z-0 opacity-20" style={{
        backgroundImage: `linear-gradient(hsl(var(--cyber-purple)) 1px, transparent 1px),
                         linear-gradient(90deg, hsl(var(--cyber-purple)) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12 animate-fade-in">
          <h1 className="text-7xl font-bold mb-4 cyber-glow bg-gradient-to-r from-cyber-pink via-cyber-lavender to-cyber-purple bg-clip-text text-transparent">
            Herizon
          </h1>
          <p className="text-xl text-cyber-lavender/90 max-w-2xl mx-auto flex items-center justify-center gap-2">
            <Shield className="w-5 h-5" />
            Empowering Women in Tech with AI-Powered Cyber Security Intelligence
            <Sparkles className="w-5 h-5" />
          </p>
        </header>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
          {/* User Input Section */}
          <Card className="glass-panel p-6 neon-border hover:scale-[1.02] transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <Search className="w-6 h-6 text-cyber-pink" />
              <h2 className="text-2xl font-bold text-foreground">Security Query</h2>
            </div>
            <div className="space-y-4">
              <Input 
                placeholder="Describe your security concern or paste logs..."
                className="glass-panel border-glass-border/50 text-foreground placeholder:text-muted-foreground h-24"
              />
              <Button className="w-full glass-panel border border-primary hover:bg-primary/20 text-primary font-semibold neon-border">
                Analyze Threat
              </Button>
            </div>
          </Card>

          {/* Incident Detection */}
          <Card className="glass-panel p-6 neon-border hover:scale-[1.02] transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-cyber-magenta" />
              <h2 className="text-2xl font-bold text-foreground">Incident Detection</h2>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 glass-panel rounded-lg">
                <span className="text-foreground">Suspicious Login Attempts</span>
                <Badge className="bg-cyber-magenta/20 text-cyber-magenta border-cyber-magenta/30">High</Badge>
              </div>
              <div className="flex justify-between items-center p-3 glass-panel rounded-lg">
                <span className="text-foreground">Unauthorized Access</span>
                <Badge className="bg-cyber-pink/20 text-cyber-pink border-cyber-pink/30">Critical</Badge>
              </div>
              <div className="flex justify-between items-center p-3 glass-panel rounded-lg">
                <span className="text-foreground">Data Exfiltration</span>
                <Badge className="bg-secondary/20 text-secondary border-secondary/30">Medium</Badge>
              </div>
            </div>
          </Card>

          {/* SaaS Discovery */}
          <Card className="glass-panel p-6 neon-border hover:scale-[1.02] transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-cyber-lavender" />
              <h2 className="text-2xl font-bold text-foreground">SaaS Discovery</h2>
            </div>
            <div className="space-y-3">
              <div className="p-4 glass-panel rounded-lg gradient-cyber">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-foreground">Connected Applications</span>
                  <span className="text-2xl font-bold text-cyber-lavender">24</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Badge className="glass-panel">Slack</Badge>
                  <Badge className="glass-panel">GitHub</Badge>
                  <Badge className="glass-panel">AWS</Badge>
                  <Badge className="glass-panel">Notion</Badge>
                </div>
              </div>
            </div>
          </Card>

          {/* Risk Scoring */}
          <Card className="glass-panel p-6 neon-border hover:scale-[1.02] transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-cyber-purple" />
              <h2 className="text-2xl font-bold text-foreground">Risk Score</h2>
            </div>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-6xl font-bold text-cyber-pink cyber-glow mb-2">7.2</div>
                <p className="text-muted-foreground">Overall Security Score</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-foreground">Identity Protection</span>
                  <span className="text-cyber-lavender">85%</span>
                </div>
                <div className="h-2 glass-panel rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyber-pink to-cyber-lavender w-[85%]" />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-foreground">Data Encryption</span>
                  <span className="text-cyber-lavender">92%</span>
                </div>
                <div className="h-2 glass-panel rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyber-purple to-cyber-magenta w-[92%]" />
                </div>
              </div>
            </div>
          </Card>

          {/* Policy Violations - Full Width */}
          <Card className="glass-panel p-6 neon-border hover:scale-[1.02] transition-all duration-300 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <FileWarning className="w-6 h-6 text-cyber-pink" />
              <h2 className="text-2xl font-bold text-foreground">Policy Violations</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 glass-panel rounded-lg gradient-cyber text-center">
                <div className="text-3xl font-bold text-cyber-pink mb-1">3</div>
                <div className="text-sm text-muted-foreground">Critical Violations</div>
              </div>
              <div className="p-4 glass-panel rounded-lg gradient-cyber text-center">
                <div className="text-3xl font-bold text-cyber-lavender mb-1">12</div>
                <div className="text-sm text-muted-foreground">Pending Reviews</div>
              </div>
              <div className="p-4 glass-panel rounded-lg gradient-cyber text-center">
                <div className="text-3xl font-bold text-cyber-purple mb-1">98%</div>
                <div className="text-sm text-muted-foreground">Compliance Rate</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Circuit line decorations */}
        <div className="fixed top-10 right-10 w-32 h-32 opacity-20 pointer-events-none">
          <div className="absolute inset-0 border-2 border-cyber-pink rounded-lg" />
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-cyber-purple" />
          <div className="absolute left-1/2 top-0 h-full w-0.5 bg-cyber-lavender" />
        </div>
        <div className="fixed bottom-10 left-10 w-32 h-32 opacity-20 pointer-events-none">
          <div className="absolute inset-0 border-2 border-cyber-magenta rounded-full" />
          <div className="absolute inset-4 border border-cyber-purple rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default Index;
