import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function useCertifyStartup() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ 
      startupId, 
      investorName 
    }: { 
      startupId: string; 
      investorName: string;
    }) => {
      const { data, error } = await supabase
        .from("startups")
        .update({ 
          is_certified: true, 
          certified_by: investorName 
        })
        .eq("id", startupId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["startups"] });
    },
  });
}
