import { Button } from "@/components/ui/button";
import { ChevronUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface VoteButtonsProps {
  upvotes: number;
  downvotes: number;
  userVote?: "up" | "down" | null;
  onVote: (type: "up" | "down") => void;
  disabled?: boolean;
  size?: "sm" | "default";
}

export function VoteButtons({
  upvotes,
  downvotes,
  userVote,
  onVote,
  disabled,
  size = "default",
}: VoteButtonsProps) {
  const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  const buttonSize = size === "sm" ? "h-7 px-2" : "h-9 px-3";

  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          buttonSize,
          "gap-1.5 transition-colors",
          userVote === "up" && "text-primary bg-primary/10"
        )}
        onClick={() => onVote("up")}
        disabled={disabled}
      >
        <ChevronUp className={iconSize} />
        <span className="text-sm font-medium">{upvotes}</span>
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          buttonSize,
          "gap-1.5 transition-colors",
          userVote === "down" && "text-destructive bg-destructive/10"
        )}
        onClick={() => onVote("down")}
        disabled={disabled}
      >
        <ChevronDown className={iconSize} />
        <span className="text-sm font-medium">{downvotes}</span>
      </Button>
    </div>
  );
}
