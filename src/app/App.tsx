import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Moon, 
  Sun, 
  Activity, 
  BarChart3, 
  DollarSign, 
  FolderTree, 
  Shield, 
  Eye,
  AlertCircle,
  Bug,
  TrendingUp,
  Lock,
  ArrowRight,
  Boxes,
  Users,
  Building2,
  CheckCircle2,
  Zap,
  Code,
  Sparkles
} from 'lucide-react';
import { FeatureCard } from '@/app/components/FeatureCard';
import { HowItWorksStep } from '@/app/components/HowItWorksStep';
import { Button } from '@/app/components/ui/button';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToDemo = () => {
    document.getElementById('final-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className={`border-b border-border sticky top-0 bg-background/95 backdrop-blur-md z-50 transition-all duration-300 ${
        scrolled ? 'shadow-sm' : ''
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center shadow-sm">
              <Boxes className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold tracking-tight">99X AI Hub</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
            <a href="#enterprise" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Enterprise</a>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            <Button 
              size="sm" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={scrollToDemo}
            >
              Request Demo
            </Button>
          </nav>
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-8 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">The Control Plane for AI Agents</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
              99X AI Hub
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto">
              Observe, debug, and govern AI agents with full visibility into performance, cost, and behavior.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-12 text-base shadow-lg shadow-primary/20"
                onClick={scrollToDemo}
              >
                Request a Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-border hover:bg-muted px-8 h-12 text-base"
              >
                View Platform
              </Button>
            </div>
          </motion.div>

          {/* Enhanced Abstract Illustration */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent blur-3xl"></div>
            <div className="relative p-12 lg:p-16 bg-gradient-to-br from-card via-card to-muted/30 rounded-3xl border border-border shadow-2xl overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
                  backgroundSize: '40px 40px'
                }}></div>
              </div>
              
              <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-4xl mx-auto">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex flex-col items-center gap-4"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
                    <div className="relative w-20 h-20 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center shadow-lg">
                      <Activity className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <div className="space-y-2 text-center">
                    <div className="w-32 h-2 bg-primary/30 rounded-full"></div>
                    <div className="w-24 h-2 bg-primary/20 rounded-full mx-auto"></div>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">Real-time Traces</p>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="flex flex-col items-center gap-4"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
                    <div className="relative w-20 h-20 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center shadow-lg">
                      <Eye className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <div className="space-y-2 text-center">
                    <div className="w-32 h-2 bg-primary/30 rounded-full"></div>
                    <div className="w-24 h-2 bg-primary/20 rounded-full mx-auto"></div>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">Full Observability</p>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="flex flex-col items-center gap-4"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
                    <div className="relative w-20 h-20 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center shadow-lg">
                      <Shield className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <div className="space-y-2 text-center">
                    <div className="w-32 h-2 bg-primary/30 rounded-full"></div>
                    <div className="w-24 h-2 bg-primary/20 rounded-full mx-auto"></div>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">Governance</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12"
        >
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">99.9%</div>
            <div className="text-sm text-muted-foreground">Uptime SLA</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">&lt;50ms</div>
            <div className="text-sm text-muted-foreground">Avg Latency</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">10M+</div>
            <div className="text-sm text-muted-foreground">Traces/Day</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">SOC 2</div>
            <div className="text-sm text-muted-foreground">Compliant</div>
          </div>
        </motion.div>
      </section>

      {/* Problem Section */}
      <section className="bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
              AI agents shouldn't be a black box.
            </h2>
            <p className="text-lg text-muted-foreground">
              Without proper observability, AI agents create operational risk and hidden costs.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: AlertCircle, title: 'Limited Visibility', description: 'Limited visibility into agent behavior' },
              { icon: Bug, title: 'Hard to Debug', description: 'Hard to debug failures and retries' },
              { icon: TrendingUp, title: 'Rising Costs', description: 'Rising LLM costs without insight' },
              { icon: Lock, title: 'No Governance', description: 'Lack of governance at scale' }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-6 bg-card rounded-xl border border-border/50 hover:border-border transition-all duration-300"
              >
                <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center mb-4 border border-border">
                  <item.icon className="w-7 h-7 text-muted-foreground" />
                </div>
                <h4 className="mb-2 font-semibold">{item.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            Full visibility and control for AI agents.
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to run AI agents confidently in production.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: 'Agent-level Logs, Metrics, and Traces',
              description: 'Complete observability across all your AI agents with detailed logs and execution traces.'
            },
            {
              title: 'Performance, Accuracy, and Latency Insights',
              description: 'Track key metrics to optimize agent performance and ensure reliability at scale.'
            },
            {
              title: 'Token Usage and Cost Tracking',
              description: 'Monitor and control LLM costs with granular visibility into token usage across agents.'
            },
            {
              title: 'Guardrails, Policies, and Team Controls',
              description: 'Implement governance policies and access controls to manage agents across teams.'
            }
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-1 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <CheckCircle2 className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="mb-3 font-semibold">{item.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Key Features */}
      <section id="features" className="bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">Key Features</h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to run AI agents in production with confidence.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Activity,
                title: 'Agent Observability',
                description: 'Real-time monitoring of all agent activities with comprehensive logging and tracing capabilities.'
              },
              {
                icon: BarChart3,
                title: 'Metrics & Performance',
                description: 'Track performance metrics, success rates, latency, and accuracy across all your agents.'
              },
              {
                icon: DollarSign,
                title: 'Cost & Token Usage',
                description: 'Monitor LLM API costs and token consumption with detailed breakdowns by agent and team.'
              },
              {
                icon: FolderTree,
                title: 'Agent Registry & Lifecycle',
                description: 'Centralized registry to manage agent deployments, versions, and lifecycle stages.'
              },
              {
                icon: Shield,
                title: 'Team & Access Control',
                description: 'Role-based access controls and team management for secure agent governance.'
              },
              {
                icon: Eye,
                title: 'Debug & Troubleshoot',
                description: 'Powerful debugging tools to identify and resolve issues quickly with detailed insights.'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <FeatureCard {...feature} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">How It Works</h2>
          <p className="text-xl text-muted-foreground">
            Get started in minutes and gain complete control over your AI agents.
          </p>
        </motion.div>
        <div className="max-w-3xl mx-auto space-y-8">
          {[
            {
              number: '1',
              title: 'Connect your AI agents',
              description: 'Integrate 99X AI Hub with your existing AI agents using our simple SDK or API. Works with any framework or platform.'
            },
            {
              number: '2',
              title: 'Observe runs, metrics, and traces',
              description: 'Start collecting real-time data on agent behavior, performance metrics, and execution traces immediately.'
            },
            {
              number: '3',
              title: 'Debug and optimize performance',
              description: 'Use our debugging tools to identify bottlenecks, fix issues, and optimize agent performance.'
            },
            {
              number: '4',
              title: 'Govern agents across teams',
              description: 'Set up policies, access controls, and team structures to manage agents at enterprise scale.'
            }
          ].map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <HowItWorksStep {...step} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Who It's For */}
      <section className="bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">Who It's For</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-card border border-border rounded-lg text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Boxes className="w-6 h-6 text-primary" />
              </div>
              <h4 className="mb-2">Platform Engineering Teams</h4>
            </div>
            <div className="p-6 bg-card border border-border rounded-lg text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <h4 className="mb-2">AI / ML Teams</h4>
            </div>
            <div className="p-6 bg-card border border-border rounded-lg text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h4 className="mb-2">CTOs & Engineering Leaders</h4>
            </div>
            <div className="p-6 bg-card border border-border rounded-lg text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <h4 className="mb-2">Enterprises Running AI Agents</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Enterprise Readiness */}
      <section id="enterprise" className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">Enterprise-Ready</h2>
          <p className="text-xl text-muted-foreground">
            Built for scale, security, and reliability.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h4 className="mb-2">Production-Ready & Secure</h4>
            <p className="text-muted-foreground text-sm">
              Enterprise-grade security and compliance
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <h4 className="mb-2">Built for Scale</h4>
            <p className="text-muted-foreground text-sm">
              Handle millions of agent runs effortlessly
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h4 className="mb-2">Enterprise-Friendly Governance</h4>
            <p className="text-muted-foreground text-sm">
              Comprehensive controls and policies
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>
            <h4 className="mb-2">99X Engineering Expertise</h4>
            <p className="text-muted-foreground text-sm">
              Backed by proven engineering excellence
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="final-cta" className="bg-gradient-to-br from-primary/10 via-primary/5 to-background border-y border-primary/20">
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl lg:text-5xl font-semibold mb-6">
            Bring clarity to your AI agents.
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join forward-thinking engineering teams using 99X AI Hub to observe, debug, and govern their AI agents in production.
          </p>
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-10"
          >
            Request a Demo
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <Boxes className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold">99X AI Hub</span>
            </div>
            <p className="text-muted-foreground text-sm">
              © 2026 99X AI Hub. The Control Plane for AI Agents.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}