"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    description: "Perfect for individuals and small projects",
    price: "$0",
    period: "forever",
    features: [
      "Up to 3 projects",
      "Basic analytics",
      "24/7 support",
      "1GB storage",
      "Community access"
    ],
    cta: "Get started",
    highlighted: false
  },
  {
    name: "Pro",
    description: "For growing teams that need more power",
    price: "$29",
    period: "per month",
    features: [
      "Unlimited projects",
      "Advanced analytics",
      "Priority support",
      "100GB storage",
      "Team collaboration",
      "Custom integrations",
      "API access"
    ],
    cta: "Start free trial",
    highlighted: true
  },
  {
    name: "Enterprise",
    description: "For large organizations with custom needs",
    price: "Custom",
    period: "contact us",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "Dedicated support",
      "Custom contracts",
      "SLA guarantee",
      "Advanced security",
      "Custom development"
    ],
    cta: "Contact sales",
    highlighted: false
  }
]

export function PricingSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll(".fade-up")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="pricing" ref={sectionRef} className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-50/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div 
            className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4"
          >
            Pricing
          </div>
          <h2 
            className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance"
            style={{ transitionDelay: "100ms" }}
          >
            Simple, transparent pricing
          </h2>
          <p 
            className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out max-w-2xl mx-auto text-lg text-muted-foreground text-pretty"
            style={{ transitionDelay: "200ms" }}
          >
            Choose the perfect plan for your needs. Always know what you&apos;ll pay. 
            No hidden fees or surprises.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out relative`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                  Most popular
                </div>
              )}
              
              {/* Glassmorphism Card */}
              <div 
                className={`h-full p-6 md:p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 ${
                  plan.highlighted 
                    ? "bg-white border-2 border-primary/20 shadow-xl shadow-primary/10" 
                    : "bg-white/70 backdrop-blur-sm border border-white/50 shadow-lg shadow-black/[0.03] hover:shadow-xl"
                }`}
              >
                {/* Plan Header */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-bold text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground text-sm">
                      /{plan.period}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-600" />
                      </div>
                      <span className="text-muted-foreground text-sm">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  className={`w-full h-11 ${
                    plan.highlighted 
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20" 
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .fade-up.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  )
}
