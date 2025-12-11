import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { useStartups } from "@/hooks/useStartups";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Search, 
  MapPin, 
  Users, 
  Calendar, 
  CheckCircle2,
  Building2,
  Loader2
} from "lucide-react";
import { Link } from "react-router-dom";

const industries = [
  { value: "all", label: "All Industries" },
  { value: "fintech", label: "Fintech" },
  { value: "healthtech", label: "Healthtech" },
  { value: "edtech", label: "Edtech" },
  { value: "saas", label: "SaaS" },
  { value: "cleantech", label: "Cleantech" },
  { value: "ai-ml", label: "AI/ML" },
];

const stages = [
  { value: "all", label: "All Stages" },
  { value: "idea", label: "Idea" },
  { value: "mvp", label: "MVP" },
  { value: "seed", label: "Seed" },
  { value: "series-a", label: "Series A" },
  { value: "series-b", label: "Series B" },
  { value: "growth", label: "Growth" },
];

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

export default function Startups() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [selectedStage, setSelectedStage] = useState("all");
  const navigate = useNavigate();
  
  const { data: startups = [], isLoading } = useStartups();

  const filteredStartups = startups.filter((startup) => {
    const matchesSearch = 
      startup.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      startup.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = selectedIndustry === "all" || startup.industry === selectedIndustry;
    const matchesStage = selectedStage === "all" || startup.stage === selectedStage;
    return matchesSearch && matchesIndustry && matchesStage;
  });

  return (
    <Layout>
      <div className="py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Discover <span className="gradient-text">Startups</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Browse our curated list of innovative startups seeking investment and certification.
            </p>
          </div>

          {/* Filters */}
          <div className="glass-card p-4 mb-8 flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search startups..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background/50"
              />
            </div>
            <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
              <SelectTrigger className="w-full md:w-48 bg-background/50">
                <SelectValue placeholder="Industry" />
              </SelectTrigger>
              <SelectContent>
                {industries.map((industry) => (
                  <SelectItem key={industry.value} value={industry.value}>
                    {industry.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedStage} onValueChange={setSelectedStage}>
              <SelectTrigger className="w-full md:w-48 bg-background/50">
                <SelectValue placeholder="Stage" />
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

          {/* Results Count */}
          <div className="mb-6 text-muted-foreground">
            {isLoading ? "Loading..." : `Showing ${filteredStartups.length} startup${filteredStartups.length !== 1 ? "s" : ""}`}
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          {/* Startups Grid */}
          {!isLoading && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStartups.map((startup, index) => (
                <div
                  key={startup.id}
                  className="glass-card p-6 hover:border-primary/30 transition-all duration-300 group animate-fade-in cursor-pointer"
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onClick={() => navigate(`/startups/${startup.id}`)}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Building2 className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-lg flex items-center gap-2">
                          {startup.name}
                          {startup.is_certified && (
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                          )}
                        </h3>
                        <Badge className={getStageColor(startup.stage)}>
                          {startup.stage.replace("-", " ").toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {startup.description}
                  </p>

                  {/* Meta Info */}
                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {startup.location}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {startup.team_size} team members
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      Founded {startup.founded_year}
                    </div>
                  </div>

                  {/* Funding & Industry */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <div>
                      <div className="text-xs text-muted-foreground">Seeking</div>
                      <div className="font-display font-semibold text-primary">
                        {formatCurrency(Number(startup.funding_goal))}
                      </div>
                    </div>
                    <Badge variant="outline" className="capitalize">
                      {startup.industry.replace("-", "/")}
                    </Badge>
                  </div>

                  {/* Certified By */}
                  {startup.is_certified && startup.certified_by && (
                    <div className="mt-4 pt-4 border-t border-border/50">
                      <div className="text-xs text-muted-foreground mb-1">Certified by</div>
                      <div className="text-sm font-medium text-primary">{startup.certified_by}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {!isLoading && filteredStartups.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No startups found matching your criteria.</p>
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 text-center">
            <Link to="/register-startup">
              <Button variant="glow" size="lg">
                Register Your Startup
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
