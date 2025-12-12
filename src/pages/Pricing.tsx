import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Check, Award, Megaphone, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const certificationPlans = [
  {
    id: "certification_1month",
    name: "1 Month",
    price: 49,
    duration: "30 days",
    popular: false,
  },
  {
    id: "certification_3months",
    name: "3 Months",
    price: 129,
    duration: "90 days",
    popular: true,
    savings: "Save 12%",
  },
  {
    id: "certification_6months",
    name: "6 Months",
    price: 229,
    duration: "180 days",
    popular: false,
    savings: "Save 22%",
  },
  {
    id: "certification_12months",
    name: "12 Months",
    price: 399,
    duration: "365 days",
    popular: false,
    savings: "Save 32%",
  },
];

const certificationFeatures = [
  "Verified certification badge",
  "Priority listing in search",
  "Investor visibility boost",
  "Trust signals for stakeholders",
  "Certification renewal reminders",
];

const advertisementPlan = {
  id: "advertisement",
  name: "Website Advertisement",
  price: 99,
  duration: "30 days",
  features: [
    "Featured on our homepage",
    "Highlighted in investor feeds",
    "Social media promotion",
    "Increased visibility",
  ],
};

export default function Pricing() {
  const { user } = useAuth();
  const { toast } = useToast();

  const handleSelectPlan = (planId: string) => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to purchase a plan.",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Coming Soon",
      description: "Payment integration will be available soon. Contact us to proceed manually.",
    });
  };

  return (
    <Layout>
      <div className="py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Sparkles className="h-3 w-3 mr-1" />
              Pricing Plans
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Boost Your <span className="gradient-text">Startup</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get certified and increase your visibility to attract more investors and build trust with stakeholders.
            </p>
          </div>

          {/* Certification Plans */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Award className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold">Verified Certification</h2>
                <p className="text-muted-foreground text-sm">Choose your certification duration</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {certificationPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={`glass-card p-6 relative ${
                    plan.popular ? "border-primary/50 ring-1 ring-primary/20" : ""
                  }`}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                      Most Popular
                    </Badge>
                  )}
                  
                  <div className="text-center mb-6">
                    <h3 className="font-display text-lg font-semibold mb-2">{plan.name}</h3>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-3xl font-bold">${plan.price}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{plan.duration}</p>
                    {plan.savings && (
                      <Badge variant="outline" className="mt-2 text-primary border-primary/30">
                        {plan.savings}
                      </Badge>
                    )}
                  </div>

                  <ul className="space-y-3 mb-6">
                    {certificationFeatures.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.popular ? "glow" : "outline"}
                    className="w-full"
                    onClick={() => handleSelectPlan(plan.id)}
                  >
                    Get Certified
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Advertisement Plan */}
          <div className="max-w-lg mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Megaphone className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold">Website Advertisement</h2>
                <p className="text-muted-foreground text-sm">Get featured on our platform</p>
              </div>
            </div>

            <div className="glass-card p-8 border-accent/30">
              <div className="text-center mb-6">
                <h3 className="font-display text-xl font-semibold mb-2">{advertisementPlan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold">${advertisementPlan.price}</span>
                  <span className="text-muted-foreground">/ month</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {advertisementPlan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant="outline"
                className="w-full border-accent/50 hover:bg-accent/10"
                onClick={() => handleSelectPlan(advertisementPlan.id)}
              >
                Start Advertising
              </Button>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">
              Don't have a startup registered yet?
            </p>
            <Link to="/register-startup">
              <Button variant="outline">Register Your Startup</Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
