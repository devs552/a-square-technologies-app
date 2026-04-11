"use client"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Users,
  Heart,
  GraduationCap,
  Zap,
  Coffee,
  TrendingUp,
} from "lucide-react"
import { AnimatedCard, FadeInScale } from "@/components/animated-card"
import { FloatingParticles } from "@/components/floating-particles"
import Link from "next/link"
import { use, useEffect, useState } from "react"

export default function HiringPage() {
 const [openPositions, setOpenPositions] = useState<any[]>([])
useEffect(() => {
  fetch("/api/jobs").then(r => r.json()).then(d => { if (d.success) setOpenPositions(d.data) })
}, [])
  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health insurance, dental, vision, and mental health support",
    },
    {
      icon: DollarSign,
      title: "Competitive Compensation",
      description: "Above-market salaries, equity options, and performance bonuses",
    },
    {
      icon: Clock,
      title: "Flexible Schedule",
      description: "Work-life balance with flexible hours and remote work options",
    },
    {
      icon: GraduationCap,
      title: "Learning & Development",
      description: "Training budget, conference attendance, and certification support",
    },
    {
      icon: Coffee,
      title: "Great Perks",
      description: "Free meals, gym membership, and modern office amenities",
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Clear career paths, mentorship programs, and promotion opportunities",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <FloatingParticles />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <FadeInScale>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Join Our Team of Innovators
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Build the future of technology with a passionate team that values creativity, collaboration, and
              continuous learning.
            </p>
          </FadeInScale>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Why A Square Technologies?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                We invest in our people and create an environment where talent thrives.
              </p>
            </div>
          </FadeInScale>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <AnimatedCard key={benefit.title} delay={index * 100}>
                  <Card className="hover:shadow-lg hover:scale-105 hover:border-primary/50 transition-all duration-300 h-full">
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{benefit.title}</CardTitle>
                      <CardDescription className="leading-relaxed">{benefit.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </AnimatedCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Open Positions</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Explore opportunities to grow your career with us.
              </p>
            </div>
          </FadeInScale>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {openPositions.map((position, index) => (
              <AnimatedCard key={position.title} delay={index * 100}>
                <Card className="hover:shadow-xl hover:scale-[1.02] transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="secondary" className="hover:scale-110 transition-transform">
                        {position.department}
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl mb-2">{position.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">{position.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 flex-shrink-0" />
                        <span>{position.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Briefcase className="w-4 h-4 flex-shrink-0" />
                        <span>
                          {position.type} • {position.experience}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <DollarSign className="w-4 h-4 flex-shrink-0" />
                        <span>{position.salary}</span>
                      </div>
                    </div>
  

<Link href={`/hiring/${position._id}/apply`}>
  <Button className="w-full hover:scale-105 transition-transform">Apply Now</Button>
</Link>
                  </CardContent>
                </Card>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedCard>
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Our Culture</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  At A Square Technologies, we believe that great work comes from great teams. Our culture is built on
                  trust, respect, and a shared commitment to excellence.
                </p>
                <ul className="space-y-4">
                  {[
                    {
                      icon: Users,
                      title: "Collaborative Environment",
                      desc: "Work with talented professionals who share your passion for technology",
                    },
                    {
                      icon: Zap,
                      title: "Innovation Driven",
                      desc: "Freedom to experiment with cutting-edge technologies",
                    },
                    {
                      icon: TrendingUp,
                      title: "Growth Mindset",
                      desc: "Continuous learning opportunities and career advancement",
                    },
                  ].map((item, index) => {
                    const Icon = item.icon
                    return (
                      <FadeInScale key={item.title} delay={index * 100}>
                        <li className="flex items-start gap-3 group">
                          <Icon className="w-6 h-6 text-primary flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                          <div>
                            <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                            <p className="text-muted-foreground text-sm">{item.desc}</p>
                          </div>
                        </li>
                      </FadeInScale>
                    )
                  })}
                </ul>
              </div>
            </AnimatedCard>
            <AnimatedCard delay={200}>
              <div>
                <img
                  src="/diverse-team-collaborating-in-modern-office.jpg"
                  alt="Team collaboration"
                  className="rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500"
                />
              </div>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <FadeInScale>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">Don't See Your Role?</h2>
            <p className="text-xl mb-8 leading-relaxed opacity-90">
              We're always looking for talented individuals. Send us your resume and let's talk about how you can
              contribute to our team.
            </p>
            <Button size="lg" variant="secondary" className="hover:scale-105 transition-transform">
              Send Your Resume
            </Button>
          </FadeInScale>
        </div>
      </section>

      <Footer />
    </div>
  )
}
