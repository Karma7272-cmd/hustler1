import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { useInvestors } from "@/hooks/useInvestors";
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
  Briefcase, 
  CheckCircle2,
  Mail,
  Building2,
  Loader2
} from "lucide-react";
import { Link } from "react-router-dom";

const investmentFocuses = [
  { value: "all", label: "All Focus Areas" },
  { value: "fintech", label: "Fintech" },
  { value: "healthtech", label: "Healthtech" },
  { value: "edtech", label: "Edtech" },
  { value: "saas", label: "SaaS" },
  { value: "cleantech", label: "Cleantech" },
  { value: "ai-ml", label: "AI/ML" },
  { value: "biotech", label: "Biotech" },
  { value: "ecommerce", label: "E-commerce" },
];

function formatCurrency(amount: number): string {
  if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(1)}M`;
  }
  return `$${(amount / 1000).toFixed(0)}K`;
}

export default function Investors() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFocus, setSelectedFocus] = useState("all");
  
  const { data: investors = [], isLoading } = useInvestors();

  const filteredInvestors = investors.filter((investor) => {
    const matchesSearch = 
      investor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      investor.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      investor.bio.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFocus = 
      selectedFocus === "all" || 
      investor.investment_focus.includes(selectedFocus);
    return matchesSearch && matchesFocus;
  });

  return (
    <Layout>
      <div className="py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Meet Our <span className="gradient-text">Investors</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Connect with verified investors actively seeking innovative startups to fund and certify.
            </p>
          </div>

          {/* Filters */}
          <div className="glass-card p-4 mb-8 flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search investors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background/50"
              />
            </div>
            <Select value={selectedFocus} onValueChange={setSelectedFocus}>
              <SelectTrigger className="w-full md:w-56 bg-background/50">
                <SelectValue placeholder="Investment Focus" />
              </SelectTrigger>
              <SelectContent>
                {investmentFocuses.map((focus) => (
                  <SelectItem key={focus.value} value={focus.value}>
                    {focus.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Results Count */}
          <div className="mb-6 text-muted-foreground">
            {isLoading ? "Loading..." : `Showing ${filteredInvestors.length} investor${filteredInvestors.length !== 1 ? "s" : ""}`}
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          {/* Investors Grid */}
          {!isLoading && (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredInvestors.map((investor, index) => (
                <div
                  key={investor.id}
                  className="glass-card p-6 hover:border-primary/30 transition-all duration-300 group animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <span className="font-display text-2xl font-bold text-primary">
                        {investor.name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display font-semibold text-xl flex items-center gap-2">
                        {investor.name}
                        {investor.is_verified && (
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                        )}
                      </h3>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Building2 className="h-4 w-4" />
                        {investor.company}
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {investor.bio}
                  </p>

                  {/* Investment Focus */}
                  <div className="mb-4">
                    <div className="text-xs text-muted-foreground mb-2">Investment Focus</div>
                    <div className="flex flex-wrap gap-2">
                      {investor.investment_focus.map((focus) => (
                        <Badge key={focus} variant="outline" className="capitalize text-xs">
                          {focus.replace("-", "/")}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {investor.location}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Briefcase className="h-4 w-4" />
                      {investor.portfolio.length} investments
                    </div>
                  </div>

                  {/* Investment Range */}
                  <div className="pt-4 border-t border-border/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs text-muted-foreground">Investment Range</div>
                        <div className="font-display font-semibold">
                          <span className="text-primary">{formatCurrency(Number(investor.min_investment))}</span>
                          <span className="text-muted-foreground mx-2">–</span>
                          <span className="text-primary">{formatCurrency(Number(investor.max_investment))}</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Mail className="h-4 w-4" />
                        Contact
                      </Button>
                    </div>
                  </div>

                  {/* Portfolio Preview */}
                  {investor.portfolio.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border/50">
                      <div className="text-xs text-muted-foreground mb-2">Portfolio Companies</div>
                      <div className="flex flex-wrap gap-2">
                        {investor.portfolio.slice(0, 3).map((company) => (
                          <Badge key={company} className="bg-secondary text-secondary-foreground text-xs">
                            {company}
                          </Badge>
                        ))}
                        {investor.portfolio.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{investor.portfolio.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {!isLoading && filteredInvestors.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No investors found matching your criteria.</p>
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 text-center glass-card p-8">
            <h3 className="font-display text-2xl font-bold mb-2">Are you an investor?</h3>
            <p className="text-muted-foreground mb-6">
              Join our network and discover promising startups to invest in and certify.
            </p>
            <Link to="/register-investor">
              <Button variant="glow" size="lg">
                Register as Investor
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
