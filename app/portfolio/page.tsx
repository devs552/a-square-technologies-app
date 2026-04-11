'use client'
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Calendar } from "lucide-react"
import { AnimatedCard, FadeInScale } from "@/components/animated-card"
import { FloatingParticles } from "@/components/floating-particles"
import { useEffect, useState } from "react"

// Sample portfolio data


export default function PortfolioPage() {
  const [portfolioProjects, setPortfolio] = useState<any[]>([])

  useEffect(() => {
    fetchPortfolio()
  }, [])

  const fetchPortfolio = async () => {
    const res = await fetch("/api/portfolio")
    const data = await res.json()
    console.log("Data", data)
    if (data.success) {
      setPortfolio(data.data)
    }
  }
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-background overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <FloatingParticles />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <FadeInScale>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Our Portfolio
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore our successful projects and the innovative solutions we've delivered to clients worldwide.
            </p>
          </FadeInScale>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {portfolioProjects.map((project, index) => (
              <AnimatedCard key={project._id} delay={index * 100}>
                <Card className="overflow-hidden hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
                  <div className="relative h-64 w-full overflow-hidden group">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 transform group-hover:scale-110 transition-transform">
                      <Badge className="bg-primary text-primary-foreground">{project.category}</Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                        <CardDescription className="text-sm flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {project.date} • {project.client}
                        </CardDescription>
                      </div>
                      <a
                        href={project.link}
                        className="text-primary hover:text-primary/80 hover:scale-110 transition-all"
                        aria-label="View project"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech:any) => (
                        <Badge key={tech} variant="secondary" className="text-xs hover:scale-110 transition-transform">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
