"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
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
    <section ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-white" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 
          className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance"
        >
          Ready to transform your workflow?
        </h2>
        <p 
          className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty"
          style={{ transitionDelay: "100ms" }}
        >
          Join thousands of teams already using Flowrise to work smarter. 
          Start your free trial today — no credit card required.
        </p>
        
        <div 
          className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ transitionDelay: "200ms" }}
        >
          <Button 
            size="lg" 
            className="w-full sm:w-auto h-12 px-8 text-base bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
          >
            Get started for free
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="w-full sm:w-auto h-12 px-8 text-base bg-white/80 backdrop-blur-sm border-border/50 hover:bg-white transition-all hover:-translate-y-0.5"
          >
            Talk to sales
          </Button>
        </div>

        <p 
          className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out mt-8 text-sm text-muted-foreground"
          style={{ transitionDelay: "300ms" }}
        >
          Free 14-day trial • No credit card required • Cancel anytime
        </p>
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
