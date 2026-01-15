import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useRazorpay } from "@/hooks/useRazorpay";
import { Check, Award, Sparkles, Shield, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const verifiedFeatures = [
  "Verified certification badge",
  "Priority listing in search results",
  "Enhanced investor visibility",
  "Trust signals for stakeholders",
  "Certification renewal reminders",
  "Premium support access",
];

export default function Pricing() {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { initiatePayment, isLoading } = useRazorpay();
  const [selectedStartup, setSelectedStartup] = useState<string>("");
  const [userStartups, setUserStartups] = useState<{ id: string; name: string }[]>([]);
  const [loadingStartups, setLoadingStartups] = useState(false);

  const fetchUserStartups = async () => {
    if (!user) return;
    
    setLoadingStartups(true);
    const { data, error } = await supabase
      .from("startups")
      .select("id, name")
      .eq("user_id", user.id);
    
    if (error) {
      toast({
        title: "Error",
        description: "Failed to fetch your startups",
        variant: "destructive",
      });
    } else {
      setUserStartups(data || []);
      if (data && data.length === 1) {
        setSelectedStartup(data[0].id);
      }
    }
    setLoadingStartups(false);
  };

  const handleGetCertified = async () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to purchase a plan.",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }

    if (userStartups.length === 0) {
      await fetchUserStartups();
      
      const { data } = await supabase
        .from("startups")
        .select("id, name")
        .eq("user_id", user.id);
      
      if (!data || data.length === 0) {
        toast({
          title: "No startup found",
          description: "Please register a startup first.",
          variant: "destructive",
        });
        navigate("/register-startup");
        return;
      }
      
      setUserStartups(data);
      if (data.length === 1) {
        setSelectedStartup(data[0].id);
        processPayment(data[0].id, data[0].name);
      }
      return;
    }

    if (!selectedStartup && userStartups.length > 1) {
      toast({
        title: "Select a startup",
        description: "Please select which startup to certify.",
        variant: "destructive",
      });
      return;
    }

    const startup = userStartups.find(s => s.id === selectedStartup) || userStartups[0];
    processPayment(startup.id, startup.name);
  };

  const processPayment = (startupId: string, startupName: string) => {
    initiatePayment({
      amount: 15,
      userId: user!.id,
      startupId,
      startupName,
      userEmail: user?.email,
      onSuccess: () => {
        navigate(`/startups/${startupId}`);
      },
    });
  };

  return (
    <Layout>
      <div className="py-12 min-h-[80vh]">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Sparkles className="h-3 w-3 mr-1" />
              Simple Pricing
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Get Your <span className="gradient-text">Verified Badge</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stand out from the crowd with a verified certification badge. Build trust with investors and stakeholders.
            </p>
          </div>

          {/* Single Pricing Card */}
          <div className="max-w-md mx-auto">
            <div className="glass-card p-8 border-primary/50 ring-1 ring-primary/20 relative overflow-hidden">
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 pointer-events-none" />
              
              <div className="relative">
                {/* Badge */}
                <div className="flex justify-center mb-6">
                  <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/25">
                    <Shield className="h-10 w-10 text-primary-foreground" />
                  </div>
                </div>

                {/* Title */}
                <div className="text-center mb-8">
                  <h3 className="font-display text-2xl font-bold mb-2">Verified Badge</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold">$15</span>
                    <span className="text-muted-foreground text-lg">/ month</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Cancel anytime • No hidden fees
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {verifiedFeatures.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Startup Selection */}
                {user && userStartups.length > 1 && (
                  <div className="mb-6">
                    <label className="text-sm text-muted-foreground mb-2 block">
                      Select startup to certify:
                    </label>
                    <Select value={selectedStartup} onValueChange={setSelectedStartup}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a startup" />
                      </SelectTrigger>
                      <SelectContent>
                        {userStartups.map((startup) => (
                          <SelectItem key={startup.id} value={startup.id}>
                            {startup.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* CTA Button */}
                <Button
                  variant="glow"
                  size="lg"
                  className="w-full text-lg py-6"
                  onClick={handleGetCertified}
                  disabled={isLoading || loadingStartups}
                >
                  {isLoading || loadingStartups ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Award className="h-5 w-5 mr-2" />
                      Get Verified Now
                    </>
                  )}
                </Button>

                {/* Trust Indicators */}
                <div className="mt-6 flex items-center justify-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Shield className="h-3 w-3" />
                    Secure Payment
                  </div>
                  <div className="flex items-center gap-1">
                    <Check className="h-3 w-3" />
                    Instant Activation
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">
              Don't have a startup registered yet?
            </p>
            <Link to="/register-startup">
              <Button variant="outline">Register Your Startup</Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
