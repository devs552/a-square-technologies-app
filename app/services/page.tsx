'use client'
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Cloud,
  Brain,
  Shield,
  Megaphone,
  Code,
  Database,
  Wifi,
  BarChart,
  Smartphone,
  CheckCircle,
} from "lucide-react"
import { AnimatedCard, FadeInScale } from "@/components/animated-card"
import { FloatingShapes } from "@/components/3d-scene"
import { useEffect, useState } from "react"
const iconMap: any = {
  cloud: Cloud,
  ai: Brain,
  machine: Brain,
  cybersecurity: Shield,
  security: Shield,
  marketing: Megaphone,
  software: Code,
  development: Code,
  database: Database,
  iot: Wifi,
  analytics: BarChart,
  mobile: Smartphone,
}
export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([])
  const getIcon = (title: string) => {
  const lower = title.toLowerCase()

  for (const key in iconMap) {
    if (lower.includes(key)) {
      return iconMap[key]
    }
  }

  return Code // default fallback
}




useEffect(() => {
  fetchServices()
}, [])

const fetchServices = async () => {
  try {
    const res = await fetch("/api/services")
    const data = await res.json()

    if (data.success) {
      setServices(data.data)
    }
  } catch (err) {
    console.error(err)
  }
}

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/20 overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
          <FloatingShapes />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <FadeInScale>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Comprehensive Technology Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From cloud infrastructure to AI-powered solutions, we provide end-to-end technology services that drive
              digital transformation and business growth.
            </p>
          </FadeInScale>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-20">
{services.map((service, index) => {
  const Icon = getIcon(service.name)
  const isEven = index % 2 === 0

  return (
    <div
      key={service._id}
      className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
    >
      {/* Alternate image/icon placeholder side */}
      <AnimatedCard className={isEven ? "lg:order-1" : "lg:order-2"}>
        <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
          <Icon className="w-8 h-8 text-primary" />
        </div>

        <h2 className="text-3xl font-bold mb-4">{service.name}</h2>

        <p className="text-muted-foreground mb-6">{service.description}</p>

        <ul className="space-y-2">
          {service.features?.split(",").map((f: string, i: number) => (
            <li key={i} className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span>{f.trim()}</span>
            </li>
          ))}
        </ul>
      </AnimatedCard>

      {/* Visual placeholder panel */}
      <div
        className={`hidden lg:flex items-center justify-center rounded-2xl bg-primary/5 border border-primary/10 min-h-[280px] ${
          isEven ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <Icon className="w-24 h-24 text-primary/20" />
      </div>
    </div>
  )
})}
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Additional Expertise</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                We offer specialized services to complement our core offerings.
              </p>
            </div>
          </FadeInScale>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Database,
                title: "Database Management",
                desc: "SQL and NoSQL database design and optimization",
                color: "primary",
              },
              {
                icon: Wifi,
                title: "IoT Solutions",
                desc: "Internet of Things connectivity and analytics",
                color: "accent",
              },
              {
                icon: BarChart,
                title: "Data Analytics",
                desc: "Business intelligence and data visualization",
                color: "primary",
              },
              {
                icon: Smartphone,
                title: "Mobile Solutions",
                desc: "Native and cross-platform mobile apps",
                color: "accent",
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <AnimatedCard key={item.title} delay={index * 100}>
                  <Card className="hover:scale-105 hover:border-primary/50 hover:shadow-lg transition-all duration-300 h-full">
                    <CardHeader>
                      <Icon className={`w-8 h-8 ${item.color === "primary" ? "text-primary" : "text-accent"} mb-2`} />
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription>{item.desc}</CardDescription>
                    </CardHeader>
                  </Card>
                </AnimatedCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <FadeInScale>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">Let's Build Something Amazing Together</h2>
            <p className="text-xl mb-8 leading-relaxed opacity-90">
              Ready to leverage our expertise? Contact us to discuss your project requirements.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="hover:scale-105 transition-transform">
                Schedule a Consultation
              </Button>
            </Link>
          </FadeInScale>
        </div>
      </section>

      <Footer />
    </div>
  )
}
