import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Post {
  id: string;
  user_id: string;
  startup_id: string | null;
  title: string;
  content: string;
  image_url: string | null;
  website_url: string | null;
  upvotes: number;
  downvotes: number;
  created_at: string;
  updated_at: string;
}

export function usePosts(startupId?: string) {
  return useQuery({
    queryKey: ["posts", startupId],
    queryFn: async () => {
      let query = supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false });

      if (startupId) {
        query = query.eq("startup_id", startupId);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Post[];
    },
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (post: {
      title: string;
      content: string;
      startup_id?: string;
      image_url?: string;
      website_url?: string;
      user_id: string;
    }) => {
      const { data, error } = await supabase
        .from("posts")
        .insert([post])
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}
