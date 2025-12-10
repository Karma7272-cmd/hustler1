import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Mail, 
  Building2, 
  MapPin, 
  Calendar,
  Settings,
  LogOut,
  CheckCircle2,
  Rocket,
  TrendingUp
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Profile() {
  // Mock user data - in real app would come from auth context
  const user = {
    name: "Demo User",
    email: "demo@venturehub.com",
    type: "startup", // or "investor"
    isVerified: false,
    joinedDate: "December 2024",
    location: "San Francisco, CA",
  };

  const startupProfile = {
    name: "Demo Startup",
    industry: "SaaS",
    stage: "Seed",
    teamSize: 5,
    fundingGoal: 1000000,
    isCertified: false,
  };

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
                  <h2 className="font-display text-2xl font-bold">{user.name}</h2>
                  {user.isVerified && (
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  )}
                </div>
                
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {user.email}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {user.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Joined {user.joinedDate}
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Badge variant="outline" className="capitalize">
                    {user.type}
                  </Badge>
                  {!user.isVerified && (
                    <Badge className="bg-muted text-muted-foreground">
                      Pending Verification
                    </Badge>
                  )}
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex flex-col gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Settings className="h-4 w-4" />
                  Settings
                </Button>
                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>

          {/* Startup Profile */}
          {user.type === "startup" && (
            <div className="glass-card p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-xl font-semibold flex items-center gap-2">
                  <Rocket className="h-5 w-5 text-primary" />
                  Your Startup
                </h3>
                <Link to="/register-startup">
                  <Button variant="outline" size="sm">Edit Profile</Button>
                </Link>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Startup Name</div>
                  <div className="font-semibold">{startupProfile.name}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Industry</div>
                  <Badge variant="outline">{startupProfile.industry}</Badge>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Stage</div>
                  <Badge className="bg-primary/20 text-primary">{startupProfile.stage}</Badge>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Team Size</div>
                  <div className="font-semibold">{startupProfile.teamSize} members</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Funding Goal</div>
                  <div className="font-display font-semibold text-primary">
                    ${(startupProfile.fundingGoal / 1000000).toFixed(1)}M
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Certification Status</div>
                  {startupProfile.isCertified ? (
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
