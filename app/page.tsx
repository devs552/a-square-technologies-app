import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArrowRight, Cloud, Brain, Shield, Megaphone, Code, Users, Award, TrendingUp } from "lucide-react"
import { Scene3D } from "@/components/3d-scene"
import { AnimatedCard, FadeInScale } from "@/components/animated-card"
import { FloatingParticles } from "@/components/floating-particles"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/20 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <FloatingParticles />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeInScale>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                Where Innovation Meets Technology Excellence
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                A Square Technologies delivers cutting-edge solutions that transform businesses through cloud computing,
                AI, cybersecurity, and digital innovation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/services">
                  <Button size="lg" className="w-full sm:w-auto group">
                    Explore Services{" "}
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto bg-transparent hover:scale-105 transition-transform"
                  >
                    Get In Touch
                  </Button>
                </Link>
              </div>
            </FadeInScale>
            <div className="hidden lg:block">
              <Scene3D />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedCard>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">About A Square Technologies</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Founded with a vision to revolutionize the technology landscape, A Square Technologies has emerged as a
                trusted partner for businesses seeking digital transformation. We combine deep technical expertise with
                innovative thinking to deliver solutions that drive real business value.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our team of seasoned professionals brings decades of combined experience across various technology
                domains, ensuring that our clients receive world-class solutions tailored to their unique needs.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "500+", label: "Projects Completed" },
                  { value: "250+", label: "Happy Clients" },
                  { value: "150+", label: "Team Members" },
                  { value: "10+", label: "Years Experience" },
                ].map((stat, index) => (
                  <FadeInScale key={stat.label} delay={index * 100}>
                    <div className="bg-card p-4 rounded-lg border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  </FadeInScale>
                ))}
              </div>
            </AnimatedCard>
            <AnimatedCard delay={200} className="relative">
              <img
                src="/modern-tech-office-workspace-with-computers-and-co.jpg"
                alt="A Square Technologies Office"
                className="rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Core Services</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                We offer a comprehensive suite of technology services designed to accelerate your digital transformation
                journey.
              </p>
            </div>
          </FadeInScale>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Cloud,
                title: "Cloud Computing",
                desc: "Scalable cloud infrastructure solutions with AWS, Azure, and Google Cloud expertise.",
                color: "primary",
              },
              {
                icon: Brain,
                title: "AI/ML Solutions",
                desc: "Advanced machine learning models and AI-powered automation for intelligent business decisions.",
                color: "accent",
              },
              {
                icon: Shield,
                title: "Cybersecurity",
                desc: "Comprehensive security solutions to protect your digital assets and ensure compliance.",
                color: "primary",
              },
              {
                icon: Megaphone,
                title: "Digital Marketing",
                desc: "Data-driven marketing strategies and social media management to amplify your brand presence.",
                color: "accent",
              },
              {
                icon: Code,
                title: "Software Development",
                desc: "Custom software solutions built with modern technologies and agile methodologies.",
                color: "primary",
              },
            ].map((service, index) => {
              const Icon = service.icon
              return (
                <AnimatedCard key={service.title} delay={index * 100}>
                  <Card className="hover:shadow-lg hover:scale-105 hover:border-primary/50 transition-all duration-300 h-full">
                    <CardHeader>
                      <div
                        className={`w-12 h-12 ${service.color === "primary" ? "bg-primary/10" : "bg-accent/10"} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                      >
                        <Icon className={`w-6 h-6 ${service.color === "primary" ? "text-primary" : "text-accent"}`} />
                      </div>
                      <CardTitle>{service.title}</CardTitle>
                      <CardDescription>{service.desc}</CardDescription>
                    </CardHeader>
                  </Card>
                </AnimatedCard>
              )
            })}

            <AnimatedCard delay={500}>
              <Card className="bg-primary text-primary-foreground hover:shadow-lg hover:scale-105 transition-all duration-300 h-full">
                <CardHeader>
                  <CardTitle>View All Services</CardTitle>
                  <CardDescription className="text-primary-foreground/80">
                    Discover our complete range of technology solutions and how we can help your business grow.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/services">
                    <Button variant="secondary" className="w-full group">
                      Explore All <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Why Choose A Square Technologies?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                We deliver excellence through innovation, expertise, and unwavering commitment to client success.
              </p>
            </div>
          </FadeInScale>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Expert Team",
                desc: "Our certified professionals bring deep expertise across multiple technology domains.",
                color: "primary",
              },
              {
                icon: Award,
                title: "Proven Track Record",
                desc: "Hundreds of successful projects delivered across diverse industries worldwide.",
                color: "accent",
              },
              {
                icon: TrendingUp,
                title: "Innovation First",
                desc: "We leverage cutting-edge technologies to deliver future-ready solutions.",
                color: "primary",
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <AnimatedCard key={item.title} delay={index * 150}>
                  <div className="text-center group hover:scale-105 transition-transform duration-300">
                    <div
                      className={`w-16 h-16 ${item.color === "primary" ? "bg-primary/10" : "bg-accent/10"} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className={`w-8 h-8 ${item.color === "primary" ? "text-primary" : "text-accent"}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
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
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">Ready to Transform Your Business?</h2>
            <p className="text-xl mb-8 leading-relaxed opacity-90">
              Let's discuss how our innovative solutions can drive your digital transformation journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto hover:scale-105 transition-transform">
                  Contact Us Today
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 hover:scale-105 transition-all"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </FadeInScale>
        </div>
      </section>

      <Footer />
    </div>
  )
}
