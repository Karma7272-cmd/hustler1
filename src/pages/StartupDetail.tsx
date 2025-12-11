import { useParams, useNavigate, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useStartups } from "@/hooks/useStartups";
import { useUserInvestor } from "@/hooks/useInvestors";
import { useCertifyStartup } from "@/hooks/useCertifyStartup";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Users,
  Calendar,
  Globe,
  Mail,
  User,
  CheckCircle2,
  Award,
  Loader2,
} from "lucide-react";
import { useState } from "react";

function formatCurrency(amount: number): string {
  if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(1)}M`;
  }
  return `$${(amount / 1000).toFixed(0)}K`;
}

function getStageColor(stage: string): string {
  const colors: Record<string, string> = {
    idea: "bg-muted text-muted-foreground",
    mvp: "bg-accent/20 text-accent",
    seed: "bg-primary/20 text-primary",
    "series-a": "bg-primary/30 text-primary",
    "series-b": "bg-primary/40 text-primary",
    growth: "bg-primary text-primary-foreground",
  };
  return colors[stage] || "bg-muted text-muted-foreground";
}

export default function StartupDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [certifyDialogOpen, setCertifyDialogOpen] = useState(false);
  
  const { data: startups = [], isLoading } = useStartups();
  const { data: investorProfile } = useUserInvestor(user?.id);
  const certifyMutation = useCertifyStartup();
  
  const startup = startups.find((s) => s.id === id);
  
  const canCertify = investorProfile && investorProfile.is_verified && startup && !startup.is_certified;

  const handleCertify = async () => {
    if (!startup || !investorProfile) return;
    
    try {
      await certifyMutation.mutateAsync({
        startupId: startup.id,
        investorName: `${investorProfile.name} (${investorProfile.company})`,
      });
      
      toast({
        title: "Startup Certified!",
        description: `You have successfully certified ${startup.name}.`,
      });
      
      setCertifyDialogOpen(false);
    } catch (error: any) {
      toast({
        title: "Certification Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (!startup) {
    return (
      <Layout>
        <div className="py-12">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold mb-4">Startup Not Found</h1>
            <p className="text-muted-foreground mb-6">The startup you're looking for doesn't exist.</p>
            <Link to="/startups">
              <Button>Back to Startups</Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Back Button */}
          <Button
            variant="ghost"
            className="mb-6 gap-2"
            onClick={() => navigate("/startups")}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Startups
          </Button>

          {/* Header Card */}
          <div className="glass-card p-8 mb-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="h-20 w-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Building2 className="h-10 w-10 text-primary" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h1 className="font-display text-3xl font-bold">{startup.name}</h1>
                  {startup.is_certified && (
                    <Badge className="bg-primary text-primary-foreground gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      Certified
                    </Badge>
                  )}
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className={getStageColor(startup.stage)}>
                    {startup.stage.replace("-", " ").toUpperCase()}
                  </Badge>
                  <Badge variant="outline" className="capitalize">
                    {startup.industry.replace("-", "/")}
                  </Badge>
                </div>
                
                <p className="text-muted-foreground">{startup.description}</p>
              </div>

              {/* Certify Button for Investors */}
              {user && investorProfile && (
                <div className="w-full md:w-auto">
                  {startup.is_certified ? (
                    <div className="text-center p-4 rounded-lg bg-primary/10 border border-primary/20">
                      <CheckCircle2 className="h-8 w-8 text-primary mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Already Certified</p>
                      <p className="text-xs text-primary font-medium">{startup.certified_by}</p>
                    </div>
                  ) : investorProfile.is_verified ? (
                    <Dialog open={certifyDialogOpen} onOpenChange={setCertifyDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="glow" className="gap-2 w-full md:w-auto">
                          <Award className="h-4 w-4" />
                          Certify Startup
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Certify {startup.name}?</DialogTitle>
                          <DialogDescription>
                            By certifying this startup, you're vouching for their legitimacy and potential. 
                            Your name and company will be displayed as the certifying investor.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="py-4">
                          <div className="glass-card p-4">
                            <p className="text-sm text-muted-foreground mb-2">Certifying as:</p>
                            <p className="font-semibold">{investorProfile.name}</p>
                            <p className="text-sm text-muted-foreground">{investorProfile.company}</p>
                          </div>
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setCertifyDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button 
                            variant="glow" 
                            onClick={handleCertify}
                            disabled={certifyMutation.isPending}
                          >
                            {certifyMutation.isPending ? "Certifying..." : "Confirm Certification"}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <div className="text-center p-4 rounded-lg bg-muted/50 border border-border">
                      <Award className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Verification Required</p>
                      <p className="text-xs text-muted-foreground">Complete verification to certify startups</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Company Info */}
            <div className="glass-card p-6">
              <h3 className="font-display text-lg font-semibold mb-4">Company Details</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">{startup.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Founded</p>
                    <p className="font-medium">{startup.founded_year}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Team Size</p>
                    <p className="font-medium">{startup.team_size} members</p>
                  </div>
                </div>
                {startup.website && (
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Website</p>
                      <a 
                        href={startup.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="font-medium text-primary hover:underline"
                      >
                        {startup.website}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Funding Info */}
            <div className="glass-card p-6">
              <h3 className="font-display text-lg font-semibold mb-4">Funding & Contact</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <p className="text-sm text-muted-foreground">Seeking Investment</p>
                  <p className="font-display text-2xl font-bold text-primary">
                    {formatCurrency(Number(startup.funding_goal))}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Founder</p>
                    <p className="font-medium">{startup.founder_name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Contact</p>
                    <a 
                      href={`mailto:${startup.founder_email}`}
                      className="font-medium text-primary hover:underline"
                    >
                      {startup.founder_email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Certification Status */}
          {startup.is_certified && startup.certified_by && (
            <div className="glass-card p-6 bg-primary/5 border-primary/20">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold">Certified Startup</h3>
                  <p className="text-sm text-muted-foreground">
                    Certified by <span className="text-primary font-medium">{startup.certified_by}</span>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
