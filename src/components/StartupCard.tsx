import { Badge } from "@/components/ui/badge";
import { VoteButtons } from "@/components/VoteButtons";
import { useAuth } from "@/contexts/AuthContext";
import { useVoteStartup, useStartupVotes } from "@/hooks/useVotes";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Users, Calendar, CheckCircle2, Building2 } from "lucide-react";

interface StartupCardProps {
  startup: {
    id: string;
    name: string;
    description: string;
    industry: string;
    stage: string;
    location: string;
    team_size: number;
    founded_year: number;
    funding_goal: number;
    is_certified: boolean;
    certified_by: string | null;
    upvotes: number;
    downvotes: number;
    logo_url?: string | null;
  };
  onClick: () => void;
  animationDelay?: string;
}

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

export function StartupCard({ startup, onClick, animationDelay }: StartupCardProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { data: votes = [] } = useStartupVotes(startup.id);
  const voteMutation = useVoteStartup();

  const userVote = votes.find((v) => v.user_id === user?.id)?.vote_type || null;
  const upvotes = votes.filter((v) => v.vote_type === "up").length;
  const downvotes = votes.filter((v) => v.vote_type === "down").length;

  const handleVote = (e: React.MouseEvent, type: "up" | "down") => {
    e.stopPropagation();
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to vote.",
        variant: "destructive",
      });
      return;
    }

    voteMutation.mutate({
      startupId: startup.id,
      userId: user.id,
      voteType: type,
    });
  };

  return (
    <div
      className="glass-card p-6 hover:border-primary/30 transition-all duration-300 group animate-fade-in cursor-pointer"
      style={{ animationDelay }}
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors overflow-hidden">
            {startup.logo_url ? (
              <img src={startup.logo_url} alt={startup.name} className="h-full w-full object-cover" />
            ) : (
              <Building2 className="h-6 w-6 text-primary" />
            )}
          </div>
          <div>
            <h3 className="font-display font-semibold text-lg flex items-center gap-2">
              {startup.name}
              {startup.is_certified && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-semibold animate-pulse">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified
                </span>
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

      {/* Voting */}
      <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
        <VoteButtons
          upvotes={upvotes}
          downvotes={downvotes}
          userVote={userVote}
          onVote={(type) => handleVote({ stopPropagation: () => {} } as React.MouseEvent, type)}
          disabled={voteMutation.isPending}
          size="sm"
        />
        {startup.is_certified && startup.certified_by && (
          <div className="text-xs text-primary font-medium truncate max-w-[120px]" title={startup.certified_by}>
            By {startup.certified_by.split('(')[0].trim()}
          </div>
        )}
      </div>
    </div>
  );
}
