import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

export default function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Perfect for testing the waters",
      features: ["1 AI Generated Website", "Basic Template", "AIBuilder Subdomain", "Community Support"],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Pro",
      price: "$19",
      description: "Best for growing businesses",
      features: ["Unlimited AI Websites", "All Premium Templates", "Custom Domain", "Priority AI Support", "Advanced SEO Tools", "Analytics Dashboard"],
      cta: "Go Pro",
      popular: true,
    },
    {
      name: "Agency",
      price: "$49",
      description: "For agencies and power users",
      features: ["Everything in Pro", "White Label Solution", "Client Management", "API Access", "Custom Branding"],
      cta: "Contact Us",
      popular: false,
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 pt-32 pb-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold font-outfit mb-6">Simple, transparent pricing</h1>
        <p className="text-xl text-muted-foreground mb-16 max-w-2xl mx-auto">
          Choose the plan that's right for your business. All plans include our core AI engine.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`p-8 rounded-3xl border bg-card text-left flex flex-col relative ${plan.popular ? 'ring-2 ring-primary shadow-xl' : ''}`}
            >
              {plan.popular && (
                <span className="absolute top-0 right-8 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-bold font-outfit mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-muted-foreground mb-8">{plan.description}</p>
              
              <div className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <div className="rounded-full bg-primary/10 p-1">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/sign-up" className="w-full">
                <Button className="w-full py-6 text-lg font-bold" variant={plan.popular ? "default" : "outline"}>
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
