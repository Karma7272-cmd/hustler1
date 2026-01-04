import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { useStartups } from "@/hooks/useStartups";
import { StartupCard } from "@/components/StartupCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Search, Loader2 } from "lucide-react";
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

export default function Startups() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [selectedStage, setSelectedStage] = useState("all");
  const navigate = useNavigate();
  
  const { data: startups = [], isLoading } = useStartups();

  // Sync search query with URL params
  useEffect(() => {
    const searchFromUrl = searchParams.get("search");
    if (searchFromUrl) {
      setSearchQuery(searchFromUrl);
    }
  }, [searchParams]);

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
                <StartupCard
                  key={startup.id}
                  startup={{
                    ...startup,
                    funding_goal: Number(startup.funding_goal),
                    upvotes: startup.upvotes ?? 0,
                    downvotes: startup.downvotes ?? 0,
                  }}
                  onClick={() => navigate(`/startups/${startup.id}`)}
                  animationDelay={`${index * 0.05}s`}
                />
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
