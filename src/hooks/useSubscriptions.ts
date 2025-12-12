import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type PlanType = 
  | "certification_1month"
  | "certification_3months"
  | "certification_6months"
  | "certification_12months"
  | "advertisement";

export interface Subscription {
  id: string;
  startup_id: string;
  user_id: string;
  plan_type: PlanType;
  price: number;
  starts_at: string;
  ends_at: string;
  is_active: boolean;
  created_at: string;
}

export const PRICING_PLANS = {
  certification_1month: { name: "1 Month Certification", price: 49, duration: 30 },
  certification_3months: { name: "3 Months Certification", price: 129, duration: 90 },
  certification_6months: { name: "6 Months Certification", price: 229, duration: 180 },
  certification_12months: { name: "12 Months Certification", price: 399, duration: 365 },
  advertisement: { name: "Website Advertisement", price: 99, duration: 30 },
};

export function useStartupSubscriptions(startupId: string) {
  return useQuery({
    queryKey: ["subscriptions", startupId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("startup_subscriptions")
        .select("*")
        .eq("startup_id", startupId)
        .eq("is_active", true)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Subscription[];
    },
    enabled: !!startupId,
  });
}

export function useCreateSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      startupId,
      userId,
      planType,
    }: {
      startupId: string;
      userId: string;
      planType: PlanType;
    }) => {
      const plan = PRICING_PLANS[planType];
      const startsAt = new Date();
      const endsAt = new Date();
      endsAt.setDate(endsAt.getDate() + plan.duration);

      const { data, error } = await supabase
        .from("startup_subscriptions")
        .insert([
          {
            startup_id: startupId,
            user_id: userId,
            plan_type: planType,
            price: plan.price,
            starts_at: startsAt.toISOString(),
            ends_at: endsAt.toISOString(),
          },
        ])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["subscriptions", variables.startupId] });
    },
  });
}
