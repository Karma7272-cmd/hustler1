import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useUpdateProfile } from "@/hooks/useProfile";
import { supabase } from "@/integrations/supabase/client";
import { 
  Rocket, 
  Building2, 
  User, 
  Mail, 
  Globe, 
  MapPin,
  Users,
  Calendar,
  DollarSign,
  CheckCircle2,
  Upload,
  Image as ImageIcon,
  X
} from "lucide-react";
import { Link } from "react-router-dom";

const industries = [
  { value: "fintech", label: "Fintech" },
  { value: "healthtech", label: "Healthtech" },
  { value: "edtech", label: "Edtech" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "saas", label: "SaaS" },
  { value: "ai-ml", label: "AI/ML" },
  { value: "cleantech", label: "Cleantech" },
  { value: "biotech", label: "Biotech" },
  { value: "other", label: "Other" },
];

const stages = [
  { value: "idea", label: "Idea Stage" },
  { value: "mvp", label: "MVP" },
  { value: "seed", label: "Seed" },
  { value: "series-a", label: "Series A" },
  { value: "series-b", label: "Series B" },
  { value: "growth", label: "Growth" },
];

export default function RegisterStartup() {
  const { toast } = useToast();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const updateProfile = useUpdateProfile();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [logoInputType, setLogoInputType] = useState<"upload" | "url">("upload");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    industry: "",
    stage: "",
    fundingGoal: "",
    foundedYear: "",
    location: "",
    website: "",
    founderName: "",
    founderEmail: "",
    teamSize: "",
    logoUrl: "",
  });

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload an image smaller than 5MB",
          variant: "destructive",
        });
        return;
      }
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
      setFormData((prev) => ({ ...prev, logoUrl: "" }));
    }
  };

  const handleLogoUrlChange = (url: string) => {
    setFormData((prev) => ({ ...prev, logoUrl: url }));
    if (url) {
      setLogoPreview(url);
      setLogoFile(null);
    } else {
      setLogoPreview(null);
    }
  };

  const clearLogo = () => {
    setLogoFile(null);
    setLogoPreview(null);
    setFormData((prev) => ({ ...prev, logoUrl: "" }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);

    try {
      let finalLogoUrl = formData.logoUrl || null;

      // Upload file if selected
      if (logoFile) {
        const fileExt = logoFile.name.split('.').pop();
        const fileName = `${user.id}/${Date.now()}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from('startup-logos')
          .upload(fileName, logoFile);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('startup-logos')
          .getPublicUrl(fileName);

        finalLogoUrl = publicUrl;
      }

      const { error } = await supabase.from("startups").insert({
        user_id: user.id,
        name: formData.name,
        description: formData.description,
        industry: formData.industry,
        stage: formData.stage,
        funding_goal: Number(formData.fundingGoal),
        founded_year: Number(formData.foundedYear),
        location: formData.location,
        website: formData.website || null,
        founder_name: formData.founderName,
        founder_email: formData.founderEmail,
        team_size: Number(formData.teamSize),
        logo_url: finalLogoUrl,
      });

      if (error) throw error;

      // Update profile to startup type
      await updateProfile.mutateAsync({ userId: user.id, userType: "startup" });

      toast({
        title: "Registration Submitted!",
        description: "Your startup has been registered successfully.",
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
              <Rocket className="h-8 w-8 text-primary" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Register Your <span className="gradient-text">Startup</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join our platform and get your startup certified by verified investors. 
              Fill out the form below to begin your journey.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Company Information */}
            <div className="glass-card p-6 md:p-8">
              <h2 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                Company Information
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Startup Name *</Label>
                  <Input
                    id="name"
                    placeholder="Enter your startup name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="website"
                      placeholder="https://yourwebsite.com"
                      value={formData.website}
                      onChange={(e) => handleChange("website", e.target.value)}
                      className="pl-10 bg-background/50"
                    />
                  </div>
                </div>
                
                {/* Logo Upload Section */}
                <div className="md:col-span-2 space-y-4">
                  <Label>Startup Logo</Label>
                  <div className="flex gap-2 mb-3">
                    <Button
                      type="button"
                      variant={logoInputType === "upload" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setLogoInputType("upload")}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                    <Button
                      type="button"
                      variant={logoInputType === "url" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setLogoInputType("url")}
                    >
                      <Globe className="h-4 w-4 mr-2" />
                      URL
                    </Button>
                  </div>

                  {logoInputType === "upload" ? (
                    <div className="flex items-start gap-4">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        id="logo-upload"
                      />
                      <label
                        htmlFor="logo-upload"
                        className="flex flex-col items-center justify-center w-32 h-32 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary/50 transition-colors bg-background/50"
                      >
                        {logoPreview ? (
                          <img
                            src={logoPreview}
                            alt="Logo preview"
                            className="w-full h-full object-cover rounded-xl"
                          />
                        ) : (
                          <>
                            <ImageIcon className="h-8 w-8 text-muted-foreground mb-2" />
                            <span className="text-xs text-muted-foreground">Click to upload</span>
                          </>
                        )}
                      </label>
                      {logoPreview && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={clearLogo}
                          className="shrink-0"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                      <p className="text-xs text-muted-foreground">
                        PNG, JPG up to 5MB
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div className="relative flex-1">
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="https://example.com/logo.png"
                          value={formData.logoUrl}
                          onChange={(e) => handleLogoUrlChange(e.target.value)}
                          className="pl-10 bg-background/50"
                        />
                      </div>
                      {logoPreview && (
                        <div className="relative">
                          <img
                            src={logoPreview}
                            alt="Logo preview"
                            className="w-16 h-16 object-cover rounded-lg border border-border"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={clearLogo}
                            className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-background border border-border"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what your startup does, the problem it solves, and your unique value proposition..."
                    value={formData.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    required
                    className="min-h-[120px] bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="industry">Industry *</Label>
                  <Select value={formData.industry} onValueChange={(value) => handleChange("industry", value)}>
                    <SelectTrigger className="bg-background/50">
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((industry) => (
                        <SelectItem key={industry.value} value={industry.value}>
                          {industry.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stage">Current Stage *</Label>
                  <Select value={formData.stage} onValueChange={(value) => handleChange("stage", value)}>
                    <SelectTrigger className="bg-background/50">
                      <SelectValue placeholder="Select stage" />
                    </SelectTrigger>
                    <SelectContent>
                      {stages.map((stage) => (
                        <SelectItem key={stage.value} value={stage.value}>
                          {stage.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
                <div className="space-y-2">
                  <Label htmlFor="foundedYear">Founded Year *</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="foundedYear"
                      type="number"
                      placeholder="2024"
                      min="1900"
                      max={new Date().getFullYear()}
                      value={formData.foundedYear}
                      onChange={(e) => handleChange("foundedYear", e.target.value)}
                      required
                      className="pl-10 bg-background/50"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Funding & Team */}
            <div className="glass-card p-6 md:p-8">
              <h2 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                Funding & Team
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fundingGoal">Funding Goal (USD) *</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="fundingGoal"
                      type="number"
                      placeholder="1000000"
                      min="0"
                      value={formData.fundingGoal}
                      onChange={(e) => handleChange("fundingGoal", e.target.value)}
                      required
                      className="pl-10 bg-background/50"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teamSize">Team Size *</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="teamSize"
                      type="number"
                      placeholder="10"
                      min="1"
                      value={formData.teamSize}
                      onChange={(e) => handleChange("teamSize", e.target.value)}
                      required
                      className="pl-10 bg-background/50"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Founder Information */}
            <div className="glass-card p-6 md:p-8">
              <h2 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Founder Information
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="founderName">Full Name *</Label>
                  <Input
                    id="founderName"
                    placeholder="John Doe"
                    value={formData.founderName}
                    onChange={(e) => handleChange("founderName", e.target.value)}
                    required
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="founderEmail">Email Address *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="founderEmail"
                      type="email"
                      placeholder="founder@startup.com"
                      value={formData.founderEmail}
                      onChange={(e) => handleChange("founderEmail", e.target.value)}
                      required
                      className="pl-10 bg-background/50"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 glass-card p-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Your data is secure and encrypted
              </div>
              <div className="flex gap-4">
                <Link to="/startups">
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </Link>
                <Button type="submit" variant="glow" disabled={isSubmitting}>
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
