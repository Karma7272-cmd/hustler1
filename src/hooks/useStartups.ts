import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";

export type Startup = Tables<"startups">;

export function useStartups() {
  return useQuery({
    queryKey: ["startups"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("startups")
        .select("*")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      return data as Startup[];
    },
  });
}

export function useUserStartup(userId: string | undefined) {
  return useQuery({
    queryKey: ["startup", userId],
    queryFn: async () => {
      if (!userId) return null;
      
      const { data, error } = await supabase
        .from("startups")
        .select("*")
        .eq("user_id", userId)
        .maybeSingle();
      
      if (error) throw error;
      return data as Startup | null;
    },
    enabled: !!userId,
  });
}
