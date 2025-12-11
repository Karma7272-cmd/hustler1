import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useUpdateProfile } from "@/hooks/useProfile";
import { supabase } from "@/integrations/supabase/client";
import { 
  TrendingUp, 
  Building2, 
  User, 
  Mail, 
  MapPin,
  DollarSign,
  CheckCircle2,
  Briefcase
} from "lucide-react";
import { Link } from "react-router-dom";

const investmentFocuses = [
  { value: "fintech", label: "Fintech" },
  { value: "healthtech", label: "Healthtech" },
  { value: "edtech", label: "Edtech" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "saas", label: "SaaS" },
  { value: "ai-ml", label: "AI/ML" },
  { value: "cleantech", label: "Cleantech" },
  { value: "biotech", label: "Biotech" },
];

export default function RegisterInvestor() {
  const { toast } = useToast();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const updateProfile = useUpdateProfile();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFocuses, setSelectedFocuses] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    location: "",
    minInvestment: "",
    maxInvestment: "",
    bio: "",
    portfolio: "",
  });

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFocusToggle = (focus: string) => {
    setSelectedFocuses((prev) =>
      prev.includes(focus)
        ? prev.filter((f) => f !== focus)
        : [...prev, focus]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);

    try {
      const portfolioArray = formData.portfolio
        ? formData.portfolio.split(",").map((p) => p.trim()).filter(Boolean)
        : [];

      const { error } = await supabase.from("investors").insert({
        user_id: user.id,
        name: formData.name,
        email: formData.email,
        company: formData.company,
        location: formData.location,
        min_investment: Number(formData.minInvestment),
        max_investment: Number(formData.maxInvestment),
        bio: formData.bio,
        investment_focus: selectedFocuses,
        portfolio: portfolioArray,
      });

      if (error) throw error;

      // Update profile to investor type
      await updateProfile.mutateAsync({ userId: user.id, userType: "investor" });

      toast({
        title: "Registration Submitted!",
        description: "Your investor profile has been created.",
      });

      navigate("/profile");
    } catch (error: any) {
      toast({
        title: "Registration Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="animate-pulse text-muted-foreground">Loading...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary/10 mb-6">
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Register as <span className="gradient-text">Investor</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join our network of verified investors. Discover promising startups 
              and help them grow through certification and funding.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div className="glass-card p-6 md:p-8">
              <h2 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Personal Information
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="investor@company.com"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                      className="pl-10 bg-background/50"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company / Fund Name *</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="company"
                      placeholder="Venture Capital Fund"
                      value={formData.company}
                      onChange={(e) => handleChange("company", e.target.value)}
                      required
                      className="pl-10 bg-background/50"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="location"
                      placeholder="City, Country"
                      value={formData.location}
                      onChange={(e) => handleChange("location", e.target.value)}
                      required
                      className="pl-10 bg-background/50"
                    />
                  </div>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="bio">Bio *</Label>
                  <Textarea
                    id="bio"
                    placeholder="Tell us about your investment experience, background, and what you look for in startups..."
                    value={formData.bio}
                    onChange={(e) => handleChange("bio", e.target.value)}
                    required
                    className="min-h-[120px] bg-background/50"
                  />
                </div>
              </div>
            </div>

            {/* Investment Preferences */}
            <div className="glass-card p-6 md:p-8">
              <h2 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                Investment Preferences
              </h2>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="minInvestment">Minimum Investment (USD) *</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="minInvestment"
                        type="number"
                        placeholder="250000"
                        min="0"
                        value={formData.minInvestment}
                        onChange={(e) => handleChange("minInvestment", e.target.value)}
                        required
                        className="pl-10 bg-background/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxInvestment">Maximum Investment (USD) *</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="maxInvestment"
                        type="number"
                        placeholder="5000000"
                        min="0"
                        value={formData.maxInvestment}
                        onChange={(e) => handleChange("maxInvestment", e.target.value)}
                        required
                        className="pl-10 bg-background/50"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Investment Focus Areas *</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {investmentFocuses.map((focus) => (
                      <div
                        key={focus.value}
                        className={`
                          flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all
                          ${selectedFocuses.includes(focus.value) 
                            ? "border-primary bg-primary/10" 
                            : "border-border hover:border-primary/50"}
                        `}
                        onClick={() => handleFocusToggle(focus.value)}
                      >
                        <Checkbox
                          checked={selectedFocuses.includes(focus.value)}
                          onCheckedChange={() => handleFocusToggle(focus.value)}
                        />
                        <span className="text-sm">{focus.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Portfolio */}
            <div className="glass-card p-6 md:p-8">
              <h2 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                Portfolio (Optional)
              </h2>
              <div className="space-y-2">
                <Label htmlFor="portfolio">Previous Investments</Label>
                <Textarea
                  id="portfolio"
                  placeholder="List some of your notable investments (company names, separated by commas)..."
                  value={formData.portfolio}
                  onChange={(e) => handleChange("portfolio", e.target.value)}
                  className="min-h-[100px] bg-background/50"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 glass-card p-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Your data is secure and encrypted
              </div>
              <div className="flex gap-4">
                <Link to="/investors">
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </Link>
                <Button 
                  type="submit" 
                  variant="glow" 
                  disabled={isSubmitting || selectedFocuses.length === 0}
                >
                  {isSubmitting ? "Submitting..." : "Submit Registration"}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
