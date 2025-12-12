import { Post } from "@/hooks/usePosts";
import { VoteButtons } from "./VoteButtons";
import { useAuth } from "@/contexts/AuthContext";
import { useVotePost, usePostVotes } from "@/hooks/useVotes";
import { useToast } from "@/hooks/use-toast";
import { ExternalLink, Image as ImageIcon, Calendar } from "lucide-react";
import { format } from "date-fns";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { data: votes = [] } = usePostVotes(post.id);
  const voteMutation = useVotePost();

  const userVote = votes.find((v) => v.user_id === user?.id)?.vote_type || null;
  const upvotes = votes.filter((v) => v.vote_type === "up").length;
  const downvotes = votes.filter((v) => v.vote_type === "down").length;

  const handleVote = (type: "up" | "down") => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to vote.",
        variant: "destructive",
      });
      return;
    }

    voteMutation.mutate({
      postId: post.id,
      userId: user.id,
      voteType: type,
    });
  };

  return (
    <div className="glass-card p-5 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="font-display font-semibold text-lg leading-tight mb-2">
            {post.title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            {format(new Date(post.created_at), "MMM d, yyyy")}
          </div>
        </div>
      </div>

      {/* Content */}
      <p className="text-muted-foreground text-sm leading-relaxed">
        {post.content}
      </p>

      {/* Image */}
      {post.image_url && (
        <div className="relative rounded-lg overflow-hidden bg-muted/30 aspect-video">
          <img
            src={post.image_url}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-border/50">
        <VoteButtons
          upvotes={upvotes}
          downvotes={downvotes}
          userVote={userVote}
          onVote={handleVote}
          disabled={voteMutation.isPending}
          size="sm"
        />

        {post.website_url && (
          <a
            href={post.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-primary hover:underline"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Visit Link
          </a>
        )}
      </div>
    </div>
  );
}
