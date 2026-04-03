"use client"

import { useEffect, useRef } from "react"
import { Star } from "lucide-react"

const testimonials = [
  {
    quote: "Flowrise has completely transformed how our team works. We&apos;ve cut our project delivery time in half and collaboration has never been smoother.",
    author: "Sarah Chen",
    role: "VP of Engineering",
    company: "TechFlow",
    avatar: "SC"
  },
  {
    quote: "The automation features alone saved us over 20 hours a week. The ROI was immediate and the team adoption was seamless.",
    author: "Marcus Johnson",
    role: "Operations Director",
    company: "ScaleUp Inc",
    avatar: "MJ"
  },
  {
    quote: "Best decision we made this year. The platform is intuitive, powerful, and the support team is incredibly responsive.",
    author: "Emily Rodriguez",
    role: "Product Lead",
    company: "Innovate Labs",
    avatar: "ER"
  },
  {
    quote: "We evaluated dozens of tools before choosing Flowrise. Nothing else comes close in terms of features and ease of use.",
    author: "David Kim",
    role: "CTO",
    company: "NextGen Solutions",
    avatar: "DK"
  },
  {
    quote: "Our entire organization runs on Flowrise now. It&apos;s become the central hub for everything we do.",
    author: "Amanda Foster",
    role: "CEO",
    company: "Bright Future Co",
    avatar: "AF"
  },
  {
    quote: "The analytics and insights have helped us make better decisions faster. Truly a game-changer for data-driven teams.",
    author: "James Liu",
    role: "Head of Analytics",
    company: "DataFirst",
    avatar: "JL"
  }
]

export function TestimonialsSection() {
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
    <section id="testimonials" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div 
            className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4"
          >
            Testimonials
          </div>
          <h2 
            className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance"
            style={{ transitionDelay: "100ms" }}
          >
            Loved by teams everywhere
          </h2>
          <p 
            className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out max-w-2xl mx-auto text-lg text-muted-foreground text-pretty"
            style={{ transitionDelay: "200ms" }}
          >
            See what industry leaders are saying about how Flowrise has 
            transformed their workflows.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="fade-up opacity-0 translate-y-4 transition-all duration-700 ease-out"
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Glassmorphism Card */}
              <div className="h-full p-6 md:p-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-white/50 shadow-lg shadow-black/[0.03] hover:shadow-xl hover:shadow-black/[0.05] transition-all duration-300 hover:-translate-y-1">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  &quot;{testimonial.quote}&quot;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">
                      {testimonial.author}
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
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
