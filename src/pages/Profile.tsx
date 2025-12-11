import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useProfile } from "@/hooks/useProfile";
import { useUserStartup } from "@/hooks/useStartups";
import { useUserInvestor } from "@/hooks/useInvestors";
import { 
  User, 
  Mail, 
  MapPin, 
  Calendar,
  LogOut,
  CheckCircle2,
  Rocket,
  TrendingUp,
  Loader2
} from "lucide-react";

function formatCurrency(amount: number): string {
  if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(1)}M`;
  }
  return `$${(amount / 1000).toFixed(0)}K`;
}

export default function Profile() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  
  const { data: profile, isLoading: profileLoading } = useProfile(user?.id);
  const { data: startup, isLoading: startupLoading } = useUserStartup(user?.id);
  const { data: investor, isLoading: investorLoading } = useUserInvestor(user?.id);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  if (loading || profileLoading) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (!user) return null;

  const userType = profile?.user_type || "startup";
  const joinedDate = new Date(user.created_at).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <Layout>
      <div className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Your <span className="gradient-text">Profile</span>
            </h1>
            <p className="text-muted-foreground">
              Manage your account and view your startup or investor profile.
            </p>
          </div>

          {/* User Card */}
          <div className="glass-card p-8 mb-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              {/* Avatar */}
              <div className="h-24 w-24 rounded-2xl bg-primary/10 flex items-center justify-center">
                <User className="h-12 w-12 text-primary" />
              </div>
              
              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="font-display text-2xl font-bold">
                    {profile?.full_name || user.email?.split("@")[0]}
                  </h2>
                </div>
                
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {user.email}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Joined {joinedDate}
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Badge variant="outline" className="capitalize">
                    {userType}
                  </Badge>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex flex-col gap-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="gap-2 text-muted-foreground"
                  onClick={handleSignOut}
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>

          {/* Startup Profile */}
          {startup && !startupLoading && (
            <div className="glass-card p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-xl font-semibold flex items-center gap-2">
                  <Rocket className="h-5 w-5 text-primary" />
                  Your Startup
                </h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Startup Name</div>
                  <div className="font-semibold">{startup.name}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Industry</div>
                  <Badge variant="outline" className="capitalize">{startup.industry}</Badge>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Stage</div>
                  <Badge className="bg-primary/20 text-primary capitalize">{startup.stage}</Badge>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Team Size</div>
                  <div className="font-semibold">{startup.team_size} members</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Funding Goal</div>
                  <div className="font-display font-semibold text-primary">
                    {formatCurrency(Number(startup.funding_goal))}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Certification Status</div>
                  {startup.is_certified ? (
                    <Badge className="bg-primary text-primary-foreground">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Certified
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-muted-foreground">
                      Awaiting Certification
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Investor Profile */}
          {investor && !investorLoading && (
            <div className="glass-card p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-xl font-semibold flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Your Investor Profile
                </h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Name</div>
                  <div className="font-semibold">{investor.name}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Company</div>
                  <div className="font-semibold">{investor.company}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Location</div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    {investor.location}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Investment Range</div>
                  <div className="font-display font-semibold">
                    <span className="text-primary">{formatCurrency(Number(investor.min_investment))}</span>
                    <span className="text-muted-foreground mx-2">–</span>
                    <span className="text-primary">{formatCurrency(Number(investor.max_investment))}</span>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <div className="text-sm text-muted-foreground mb-1">Investment Focus</div>
                  <div className="flex flex-wrap gap-2">
                    {investor.investment_focus.map((focus) => (
                      <Badge key={focus} variant="outline" className="capitalize">
                        {focus.replace("-", "/")}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Verification Status</div>
                  {investor.is_verified ? (
                    <Badge className="bg-primary text-primary-foreground">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-muted-foreground">
                      Pending Verification
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* No Profile Yet */}
          {!startup && !investor && !startupLoading && !investorLoading && (
            <div className="glass-card p-8 mb-8 text-center">
              <p className="text-muted-foreground mb-4">
                You haven't registered as a startup or investor yet.
              </p>
              <div className="flex justify-center gap-4">
                <Link to="/register-startup">
                  <Button variant="outline">Register as Startup</Button>
                </Link>
                <Link to="/register-investor">
                  <Button variant="glow">Register as Investor</Button>
                </Link>
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-4">
            <Link to="/startups" className="glass-card p-6 hover:border-primary/30 transition-all group">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Rocket className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Browse Startups</h4>
                  <p className="text-sm text-muted-foreground">Discover innovative companies</p>
                </div>
              </div>
            </Link>
            
            <Link to="/investors" className="glass-card p-6 hover:border-primary/30 transition-all group">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Find Investors</h4>
                  <p className="text-sm text-muted-foreground">Connect with funding partners</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
