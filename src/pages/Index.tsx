import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { ArrowRight, Shield, Rocket, Users, TrendingUp, CheckCircle2 } from "lucide-react";

const stats = [
  { value: "500+", label: "Startups Registered" },
  { value: "150+", label: "Active Investors" },
  { value: "$50M+", label: "Funding Connected" },
  { value: "92%", label: "Certification Rate" },
];

const features = [
  {
    icon: Shield,
    title: "Verified Certification",
    description: "Get your startup certified by verified investors to build credibility and trust.",
  },
  {
    icon: Rocket,
    title: "Startup Showcase",
    description: "Present your vision to a curated network of active investors seeking opportunities.",
  },
  {
    icon: Users,
    title: "Investor Network",
    description: "Connect with verified investors who match your industry and funding requirements.",
  },
  {
    icon: TrendingUp,
    title: "Growth Tracking",
    description: "Monitor your startup's progress and milestones through our comprehensive dashboard.",
  },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="hero-glow top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2" />
        <div className="hero-glow bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 opacity-50" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-fade-in">
              <CheckCircle2 className="h-4 w-4" />
              Trusted by 500+ startups worldwide
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Where Startups Get
              <span className="gradient-text block">Certified & Funded</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Register your startup, connect with verified investors, and get certified 
              to stand out in the competitive startup ecosystem.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Link to="/register-startup">
                <Button variant="hero" className="group">
                  Register Your Startup
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/investors">
                <Button variant="hero-outline">
                  Explore Investors
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-border/50 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={stat.label} 
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="font-display text-4xl md:text-5xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-muted-foreground mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Why Choose VentureHub?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We provide the tools and network you need to take your startup from idea to funded success.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="glass-card p-6 hover:border-primary/30 transition-all duration-300 group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="hero-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-card p-12 md:p-16 text-center max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Certified?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Join hundreds of startups that have already secured investor certification 
              and accelerated their growth journey.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register-startup">
                <Button variant="glow" size="xl">
                  Start Registration
                </Button>
              </Link>
              <Link to="/startups">
                <Button variant="outline" size="xl">
                  View Startups
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          © 2024 VentureHub. All rights reserved.
        </div>
      </footer>
    </Layout>
  );
}
