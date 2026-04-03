"use client"

import { useEffect, useRef } from "react"
import { 
  Zap, 
  Shield, 
  BarChart3, 
  Users, 
  Workflow, 
  Globe 
} from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Experience blazing-fast performance with our optimized infrastructure. No more waiting around."
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade encryption and compliance with SOC 2, GDPR, and HIPAA standards built in."
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Get real-time insights with powerful analytics dashboards and custom reporting tools."
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Work together seamlessly with real-time editing, comments, and version history."
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Automate repetitive tasks and create custom workflows that save hours every week."
  },
  {
    icon: Globe,
    title: "Global CDN",
    description: "Lightning-fast content delivery with 200+ edge locations around the world."
  }
]

export function FeaturesSection() {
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
    <section id="features" ref={sectionRef} className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div 
            className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4"
          >
            Features
          </div>
          <h2 
            className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance"
            style={{ transitionDelay: "100ms" }}
          >
            Everything you need to succeed
          </h2>
          <p 
            className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out max-w-2xl mx-auto text-lg text-muted-foreground text-pretty"
            style={{ transitionDelay: "200ms" }}
          >
            Powerful features designed to help teams work smarter, not harder. 
            Built for scale from day one.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out group"
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Glassmorphism Card */}
              <div className="h-full p-6 md:p-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-white/50 shadow-lg shadow-black/[0.03] hover:shadow-xl hover:shadow-black/[0.05] transition-all duration-300 hover:-translate-y-1">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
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
