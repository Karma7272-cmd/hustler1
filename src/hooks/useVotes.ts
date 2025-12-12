import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Vote {
  id: string;
  user_id: string;
  vote_type: "up" | "down";
}

export function usePostVotes(postId: string) {
  return useQuery({
    queryKey: ["post-votes", postId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("post_votes")
        .select("*")
        .eq("post_id", postId);
      if (error) throw error;
      return data as Vote[];
    },
  });
}

export function useStartupVotes(startupId: string) {
  return useQuery({
    queryKey: ["startup-votes", startupId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("startup_votes")
        .select("*")
        .eq("startup_id", startupId);
      if (error) throw error;
      return data as Vote[];
    },
  });
}

export function useVotePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      postId,
      userId,
      voteType,
    }: {
      postId: string;
      userId: string;
      voteType: "up" | "down";
    }) => {
      // Check if user already voted
      const { data: existing } = await supabase
        .from("post_votes")
        .select("*")
        .eq("post_id", postId)
        .eq("user_id", userId)
        .maybeSingle();

      if (existing) {
        if (existing.vote_type === voteType) {
          // Remove vote
          await supabase.from("post_votes").delete().eq("id", existing.id);
        } else {
          // Change vote
          await supabase
            .from("post_votes")
            .update({ vote_type: voteType })
            .eq("id", existing.id);
        }
      } else {
        // New vote
        await supabase.from("post_votes").insert([
          {
            post_id: postId,
            user_id: userId,
            vote_type: voteType,
          },
        ]);
      }

      // Count votes and update post
      const { data: upvotes } = await supabase
        .from("post_votes")
        .select("id")
        .eq("post_id", postId)
        .eq("vote_type", "up");

      const { data: downvotes } = await supabase
        .from("post_votes")
        .select("id")
        .eq("post_id", postId)
        .eq("vote_type", "down");

      await supabase
        .from("posts")
        .update({
          upvotes: upvotes?.length || 0,
          downvotes: downvotes?.length || 0,
        })
        .eq("id", postId);

      return { upvotes: upvotes?.length || 0, downvotes: downvotes?.length || 0 };
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["post-votes", variables.postId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

export function useVoteStartup() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      startupId,
      userId,
      voteType,
    }: {
      startupId: string;
      userId: string;
      voteType: "up" | "down";
    }) => {
      // Check if user already voted
      const { data: existing } = await supabase
        .from("startup_votes")
        .select("*")
        .eq("startup_id", startupId)
        .eq("user_id", userId)
        .maybeSingle();

      if (existing) {
        if (existing.vote_type === voteType) {
          // Remove vote
          await supabase.from("startup_votes").delete().eq("id", existing.id);
        } else {
          // Change vote
          await supabase
            .from("startup_votes")
            .update({ vote_type: voteType })
            .eq("id", existing.id);
        }
      } else {
        // New vote
        await supabase.from("startup_votes").insert([
          {
            startup_id: startupId,
            user_id: userId,
            vote_type: voteType,
          },
        ]);
      }

      // Count votes and update startup
      const { data: upvotes } = await supabase
        .from("startup_votes")
        .select("id")
        .eq("startup_id", startupId)
        .eq("vote_type", "up");

      const { data: downvotes } = await supabase
        .from("startup_votes")
        .select("id")
        .eq("startup_id", startupId)
        .eq("vote_type", "down");

      await supabase
        .from("startups")
        .update({
          upvotes: upvotes?.length || 0,
          downvotes: downvotes?.length || 0,
        })
        .eq("id", startupId);

      return { upvotes: upvotes?.length || 0, downvotes: downvotes?.length || 0 };
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["startup-votes", variables.startupId] });
      queryClient.invalidateQueries({ queryKey: ["startups"] });
    },
  });
}
