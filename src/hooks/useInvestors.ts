import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";

export type Investor = Tables<"investors">;

export function useInvestors() {
  return useQuery({
    queryKey: ["investors"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("investors")
        .select("*")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      return data as Investor[];
    },
  });
}

export function useUserInvestor(userId: string | undefined) {
  return useQuery({
    queryKey: ["investor", userId],
    queryFn: async () => {
      if (!userId) return null;
      
      const { data, error } = await supabase
        .from("investors")
        .select("*")
        .eq("user_id", userId)
        .maybeSingle();
      
      if (error) throw error;
      return data as Investor | null;
    },
    enabled: !!userId,
  });
}
