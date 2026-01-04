import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, Rocket, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useStartups } from "@/hooks/useStartups";
import { useInvestors } from "@/hooks/useInvestors";
import { cn } from "@/lib/utils";

export function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { data: startups = [] } = useStartups();
  const { data: investors = [] } = useInvestors();

  // Filter results based on query
  const filteredStartups = query.trim()
    ? startups
        .filter(
          (s) =>
            s.name.toLowerCase().includes(query.toLowerCase()) ||
            s.description.toLowerCase().includes(query.toLowerCase()) ||
            s.industry.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 3)
    : [];

  const filteredInvestors = query.trim()
    ? investors
        .filter(
          (i) =>
            i.name.toLowerCase().includes(query.toLowerCase()) ||
            i.company.toLowerCase().includes(query.toLowerCase()) ||
            i.investment_focus.some((f) =>
              f.toLowerCase().includes(query.toLowerCase())
            )
        )
        .slice(0, 3)
    : [];

  const hasResults = filteredStartups.length > 0 || filteredInvestors.length > 0;
  const showDropdown = isOpen && query.trim().length > 0;

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/startups?search=${encodeURIComponent(query.trim())}`);
      setQuery("");
      setIsOpen(false);
    }
  };

  const handleStartupClick = (id: string) => {
    navigate(`/startups/${id}`);
    setQuery("");
    setIsOpen(false);
  };

  const handleInvestorClick = (id: string) => {
    navigate(`/investors?highlight=${id}`);
    setQuery("");
    setIsOpen(false);
  };

  const handleViewAllStartups = () => {
    navigate(`/startups?search=${encodeURIComponent(query.trim())}`);
    setQuery("");
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSearch}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            ref={inputRef}
            type="text"
            placeholder="Search startups, investors..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            className="pl-10 pr-10 bg-secondary/50 border-border/50 focus:bg-background"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

      {/* Search Results Dropdown */}
      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-lg shadow-xl z-50 overflow-hidden">
          {hasResults ? (
            <div className="max-h-80 overflow-y-auto">
              {/* Startups Section */}
              {filteredStartups.length > 0 && (
                <div>
                  <div className="px-3 py-2 text-xs font-medium text-muted-foreground bg-muted/50 flex items-center gap-2">
                    <Rocket className="h-3 w-3" />
                    Startups
                  </div>
                  {filteredStartups.map((startup) => (
                    <button
                      key={startup.id}
                      onClick={() => handleStartupClick(startup.id)}
                      className="w-full px-3 py-2.5 text-left hover:bg-muted/50 transition-colors flex items-center gap-3"
                    >
                      {startup.logo_url ? (
                        <img
                          src={startup.logo_url}
                          alt={startup.name}
                          className="h-8 w-8 rounded-md object-cover"
                        />
                      ) : (
                        <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary">
                            {startup.name.charAt(0)}
                          </span>
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{startup.name}</div>
                        <div className="text-xs text-muted-foreground truncate">
                          {startup.industry} • {startup.stage}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Investors Section */}
              {filteredInvestors.length > 0 && (
                <div>
                  <div className="px-3 py-2 text-xs font-medium text-muted-foreground bg-muted/50 flex items-center gap-2">
                    <Users className="h-3 w-3" />
                    Investors
                  </div>
                  {filteredInvestors.map((investor) => (
                    <button
                      key={investor.id}
                      onClick={() => handleInvestorClick(investor.id)}
                      className="w-full px-3 py-2.5 text-left hover:bg-muted/50 transition-colors flex items-center gap-3"
                    >
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {investor.name.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{investor.name}</div>
                        <div className="text-xs text-muted-foreground truncate">
                          {investor.company}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* View All Button */}
              <button
                onClick={handleViewAllStartups}
                className="w-full px-3 py-2.5 text-sm text-primary hover:bg-muted/50 transition-colors text-center border-t border-border"
              >
                View all results for "{query}"
              </button>
            </div>
          ) : (
            <div className="px-3 py-6 text-center text-muted-foreground">
              No results found for "{query}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}
