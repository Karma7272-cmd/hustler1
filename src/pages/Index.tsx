import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { ArrowRight, Shield, Rocket, Users, TrendingUp, CheckCircle2, X, MessageCircle, ArrowUp, ArrowDown, ExternalLink, Flame } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useStartups } from "@/hooks/useStartups";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
const stats = [{
  value: "500+",
  label: "Startups Registered"
}, {
  value: "150+",
  label: "Active Investors"
}, {
  value: "$50M+",
  label: "Funding Connected"
}, {
  value: "92%",
  label: "Certification Rate"
}];
const features = [{
  icon: Shield,
  title: "Verified Certification",
  description: "Get your startup certified by verified investors to build credibility and trust."
}, {
  icon: Rocket,
  title: "Startup Showcase",
  description: "Present your vision to a curated network of active investors seeking opportunities."
}, {
  icon: Users,
  title: "Investor Network",
  description: "Connect with verified investors who match your industry and funding requirements."
}, {
  icon: TrendingUp,
  title: "Growth Tracking",
  description: "Monitor your startup's progress and milestones through our comprehensive dashboard."
}];
const trendingThreads = [{
  community: "v/venturehub",
  title: "Best AI Startups: Nominate Your Favorites for the VentureHub Awards",
  upvotes: 315,
  comments: 42,
  online: 10
}, {
  community: "v/funding",
  title: "The Funding Reset: What's Changed in 2024",
  upvotes: 11,
  comments: 0
}, {
  community: "v/growth",
  title: "How to reach your first 1000 users",
  upvotes: 16,
  comments: 0
}];
function WelcomeBanner({
  onClose
}: {
  onClose: () => void;
}) {
  return <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-border rounded-xl p-6 mb-8 flex items-start justify-between">
      <div className="flex items-start gap-4">
        <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <Rocket className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground text-lg">Welcome to VentureHub!</h3>
          <p className="text-muted-foreground">
            The place to discover and support innovative startups.{" "}
            <Link to="/startups" className="text-primary hover:underline">
              Take a tour.
            </Link>
          </p>
        </div>
      </div>
      <Button variant="ghost" size="icon" onClick={onClose} className="shrink-0">
        <X className="h-5 w-5" />
      </Button>
    </div>;
}
function StartupListItem({
  startup,
  rank
}: {
  startup: any;
  rank: number;
}) {
  const navigate = useNavigate();
  const industryColors: Record<string, string> = {
    "Technology": "bg-blue-500/10 text-blue-400",
    "FinTech": "bg-green-500/10 text-green-400",
    "HealthTech": "bg-red-500/10 text-red-400",
    "EdTech": "bg-purple-500/10 text-purple-400",
    "AI/ML": "bg-amber-500/10 text-amber-400",
    "SaaS": "bg-cyan-500/10 text-cyan-400"
  };

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't navigate if clicking on external link or vote buttons
    const target = e.target as HTMLElement;
    if (target.closest('a[href^="http"]') || target.closest('[data-vote-button]')) {
      return;
    }
    navigate(`/startups/${startup.id}`);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="border border-border rounded-xl p-4 hover:border-primary/30 transition-all bg-card/50 hover:bg-card cursor-pointer"
    >
      <div className="flex items-center gap-4">
        {/* Rank & Icon */}
        <div className="flex items-center gap-3">
          <span className="text-muted-foreground font-medium w-6 text-center">{rank}.</span>
          <div className="h-14 w-14 rounded-xl flex items-center justify-center text-2xl font-bold overflow-hidden" style={{
            background: startup.logo_url ? 'transparent' : `linear-gradient(135deg, hsl(${rank * 50 % 360}, 70%, 50%), hsl(${(rank * 50 + 40) % 360}, 70%, 40%))`
          }}>
            {startup.logo_url ? (
              <img src={startup.logo_url} alt={startup.name} className="h-full w-full object-cover rounded-xl" />
            ) : (
              startup.name.charAt(0)
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground hover:text-primary transition-colors truncate">
              {startup.name}
            </span>
            {startup.website && (
              <a href={startup.website} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-primary" />
              </a>
            )}
          </div>
          <p className="text-muted-foreground text-sm line-clamp-1">{startup.description}</p>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant="secondary" className={industryColors[startup.industry] || "bg-muted text-muted-foreground"}>
              {startup.industry}
            </Badge>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">{startup.stage}</span>
          </div>
        </div>

        {/* Vote & Comments */}
        <div className="flex items-center gap-3 shrink-0">
          <div 
            data-vote-button
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col items-center border border-border rounded-lg px-3 py-2 hover:border-primary/50 transition-colors cursor-pointer bg-primary/5"
          >
            <ArrowUp className="h-4 w-4 text-primary" strokeWidth={3} />
            <span className="text-sm font-medium">{startup.upvotes}</span>
          </div>
          <div 
            data-vote-button
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col items-center border border-border rounded-lg px-3 py-2 hover:border-destructive/50 transition-colors cursor-pointer bg-destructive/5"
          >
            <ArrowDown className="h-4 w-4 text-destructive" strokeWidth={3} />
            <span className="text-sm font-medium">{startup.downvotes}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
function TrendingSidebar() {
  return <div className="space-y-6">
      <h3 className="font-semibold text-lg">Trending Discussions</h3>
      <div className="space-y-4">
        {trendingThreads.map((thread, index) => <div key={index} className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              {index === 0 && <Flame className="h-4 w-4 text-orange-500" />}
              <span className="text-muted-foreground">{thread.community}</span>
            </div>
            <p className="text-sm font-medium text-foreground hover:text-primary cursor-pointer transition-colors line-clamp-2">
              {thread.title}
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <ArrowUp className="h-3 w-3" /> Upvote ({thread.upvotes})
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="h-3 w-3" /> {thread.comments}
              </span>
              {thread.online && <span className="flex items-center gap-1">
                  <span className="h-2 w-2 bg-green-500 rounded-full" />
                  {thread.online} online
                </span>}
            </div>
          </div>)}
      </div>
    </div>;
}
function AuthenticatedHome() {
  const [showBanner, setShowBanner] = useState(true);
  const {
    data: startups,
    isLoading
  } = useStartups();
  const sortedStartups = startups?.slice().sort((a, b) => b.upvotes - a.upvotes) || [];
  return <Layout>
      <div className="container mx-auto px-4 py-8">
        {showBanner && <WelcomeBanner onClose={() => setShowBanner(false)} />}
        
        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <h2 className="font-display text-2xl font-bold mb-6">Top Startups Today</h2>
            
            {isLoading ? <div className="space-y-4">
                {[1, 2, 3, 4, 5].map(i => <div key={i} className="border border-border rounded-xl p-4 animate-pulse">
                    <div className="flex items-center gap-4">
                      <div className="h-14 w-14 bg-muted rounded-xl" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-muted rounded w-1/3" />
                        <div className="h-3 bg-muted rounded w-2/3" />
                      </div>
                    </div>
                  </div>)}
              </div> : sortedStartups.length > 0 ? <div className="space-y-4">
                {sortedStartups.map((startup, index) => <StartupListItem key={startup.id} startup={startup} rank={index + 1} />)}
              </div> : <div className="text-center py-12 text-muted-foreground">
                <Rocket className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No startups yet. Be the first to register!</p>
                <Link to="/register-startup">
                  <Button variant="outline" className="mt-4">
                    Register Your Startup
                  </Button>
                </Link>
              </div>}
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block w-80 shrink-0">
            <div className="sticky top-24">
              <TrendingSidebar />
              
              <div className="mt-8 p-4 border border-border rounded-xl bg-card/50">
                <h4 className="font-semibold mb-2">Quick Actions</h4>
                <div className="space-y-2">
                  <Link to="/register-startup" className="block">
                    <Button variant="outline" className="w-full justify-start">
                      <Rocket className="h-4 w-4 mr-2" />
                      Submit a Startup
                    </Button>
                  </Link>
                  <Link to="/investors" className="block">
                    <Button variant="outline" className="w-full justify-start">
                      <Users className="h-4 w-4 mr-2" />
                      Browse Investors
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </Layout>;
}
function GuestHome() {
  return <Layout>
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
            
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight animate-fade-in" style={{
            animationDelay: "0.1s"
          }}>
              Where Startups Get
              <span className="gradient-text block">Certified & Funded</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{
            animationDelay: "0.2s"
          }}>
              Register your startup, connect with verified investors, and get certified 
              to stand out in the competitive startup ecosystem.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{
            animationDelay: "0.3s"
          }}>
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
            {stats.map((stat, index) => <div key={stat.label} className="text-center animate-fade-in" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <div className="font-display text-4xl md:text-5xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-muted-foreground mt-2">{stat.label}</div>
              </div>)}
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
            {features.map((feature, index) => <div key={feature.title} className="glass-card p-6 hover:border-primary/30 transition-all duration-300 group animate-fade-in" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>)}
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
    </Layout>;
}
export default function Index() {
  const {
    user,
    loading
  } = useAuth();
  if (loading) {
    return <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
        </div>
      </Layout>;
  }
  return user ? <AuthenticatedHome /> : <GuestHome />;
}