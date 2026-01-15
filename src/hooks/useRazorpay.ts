import { useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

declare global {
  interface Window {
    Razorpay: any;
  }
}

const RAZORPAY_KEY_ID = "rzp_live_RmkssLbXJRxtd6";

export function useRazorpay() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const loadRazorpayScript = useCallback((): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }, []);

  const initiatePayment = useCallback(
    async ({
      amount,
      userId,
      startupId,
      startupName,
      userEmail,
      onSuccess,
      onFailure,
    }: {
      amount: number;
      userId: string;
      startupId: string;
      startupName: string;
      userEmail?: string;
      onSuccess?: () => void;
      onFailure?: (error: string) => void;
    }) => {
      setIsLoading(true);

      try {
        const scriptLoaded = await loadRazorpayScript();
        if (!scriptLoaded) {
          throw new Error("Failed to load Razorpay SDK");
        }

        // Create order via edge function
        const { data: orderData, error: orderError } = await supabase.functions.invoke(
          "razorpay-checkout",
          {
            body: {
              amount,
              currency: "USD",
              receipt: `startup_${startupId}_${Date.now()}`,
              notes: {
                startup_name: startupName,
              },
              userId,
              startupId,
            },
          }
        );

        if (orderError || !orderData?.orderId) {
          throw new Error(orderError?.message || "Failed to create order");
        }

        const options = {
          key: RAZORPAY_KEY_ID,
          amount: orderData.amount,
          currency: orderData.currency,
          name: "Hustler",
          description: "Verified Badge - Monthly Subscription",
          order_id: orderData.orderId,
          prefill: {
            email: userEmail || "",
          },
          theme: {
            color: "#6366f1",
          },
          handler: async (response: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) => {
            try {
              // Verify payment via edge function
              const { data: verifyData, error: verifyError } = await supabase.functions.invoke(
                "razorpay-verify",
                {
                  body: {
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature,
                    userId,
                    startupId,
                  },
                }
              );

              if (verifyError || !verifyData?.success) {
                throw new Error(verifyError?.message || "Payment verification failed");
              }

              toast({
                title: "Payment Successful!",
                description: "Your startup is now verified with the certified badge.",
              });

              onSuccess?.();
            } catch (error: any) {
              toast({
                title: "Verification Failed",
                description: error.message || "Payment verification failed",
                variant: "destructive",
              });
              onFailure?.(error.message);
            }
          },
          modal: {
            ondismiss: () => {
              setIsLoading(false);
              toast({
                title: "Payment Cancelled",
                description: "You cancelled the payment process.",
                variant: "destructive",
              });
            },
          },
        };

        const razorpay = new window.Razorpay(options);
        razorpay.open();
      } catch (error: any) {
        toast({
          title: "Payment Error",
          description: error.message || "Failed to initiate payment",
          variant: "destructive",
        });
        onFailure?.(error.message);
      } finally {
        setIsLoading(false);
      }
    },
    [loadRazorpayScript, toast]
  );

  return { initiatePayment, isLoading };
}
