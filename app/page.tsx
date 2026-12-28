import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  ArrowRight,
  Cloud,
  Brain,
  Shield,
  Megaphone,
  Code,
  Users,
  Award,
  TrendingUp,
  Quote,
  CheckCircle2,
  Building2,
  Factory,
  ShoppingBag,
  HeartPulse,
  Landmark,
  Rocket,
  Sparkles,
} from "lucide-react"
import { Scene3D } from "@/components/3d-scene"
import { AnimatedCard, FadeInScale } from "@/components/animated-card"
import { FloatingParticles } from "@/components/floating-particles"
import { StaggerContainer, StaggerItem } from "../components/stagger"
import { AnimatedCounter } from "../components/animated-counter"
import ChatWidget from "@/components/chat/ChatWidget"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-background to-muted/20 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <FloatingParticles />
        </div>
        {/* soft glow blobs for depth */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute top-40 -right-24 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1.5s" }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeInScale>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-sm text-primary mb-6 animate-in fade-in slide-in-from-top-2 duration-700">
                <Sparkles className="w-4 h-4" />
                Trusted by 250+ businesses worldwide
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                Where Innovation Meets Technology Excellence
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                A Sqaure Hub delivers cutting-edge solutions that transform businesses through cloud
                computing, AI, cybersecurity, and digital innovation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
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

              {/* Quick trust row */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
                {["ISO 27001 Certified", "AWS Advanced Partner", "24/7 Support"].map((item, i) => (
                  <FadeInScale key={item} delay={i * 100}>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      {item}
                    </span>
                  </FadeInScale>
                ))}
              </div>
            </FadeInScale>
            <div className="hidden lg:block">
              <Scene3D />
            </div>
          </div>
        </div>
      </section>

      {/* Logo / Client Marquee */}
      <section className="py-10 border-y border-border bg-muted/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground mb-6">
            Powering digital transformation for industry leaders
          </p>
          <div className="relative flex overflow-hidden">
            <div className="flex gap-16 animate-[marquee_25s_linear_infinite] whitespace-nowrap">
              {[...Array(2)].map((_, dup) =>
                ["NexaCorp", "Vertex Labs", "OrbitPay", "BlueStack", "Meridian", "Fusionworks"].map((name) => (
                  <span
                    key={`${name}-${dup}`}
                    className="text-xl font-semibold text-muted-foreground/50 hover:text-primary transition-colors"
                  >
                    {name}
                  </span>
                )),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedCard>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">About A Sqaure Hub</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Founded with a vision to revolutionize the technology landscape, A Sqaure Hub has emerged as
                a trusted partner for businesses seeking digital transformation. We combine deep technical expertise
                with innovative thinking to deliver solutions that drive real business value.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our team of seasoned professionals brings decades of combined experience across various technology
                domains, ensuring that our clients receive world-class solutions tailored to their unique needs.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: 500, suffix: "+", label: "Projects Completed" },
                  { value: 250, suffix: "+", label: "Happy Clients" },
                  { value: 150, suffix: "+", label: "Team Members" },
                  { value: 10, suffix: "+", label: "Years Experience" },
                ].map((stat, index) => (
                  <FadeInScale key={stat.label} delay={index * 100}>
                    <div className="bg-card p-4 rounded-lg border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <div className="text-3xl font-bold text-primary mb-2">
                        <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  </FadeInScale>
                ))}
              </div>
            </AnimatedCard>
            <AnimatedCard delay={200} className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-tr from-primary/30 to-accent/30 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img
                src="/modern-tech-office-workspace-with-computers-and-co.jpg"
                alt="A Sqaure Hub Office"
                className="relative rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500"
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
                We offer a comprehensive suite of technology services designed to accelerate your digital
                transformation journey.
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
                  <Card className="group hover:shadow-lg hover:scale-105 hover:border-primary/50 transition-all duration-300 h-full overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition-all duration-500" />
                    <CardHeader className="relative">
                      <div
                        className={`w-12 h-12 ${service.color === "primary" ? "bg-primary/10" : "bg-accent/10"} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}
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

      {/* Process / How We Work */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">How We Work</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                A proven, transparent process that takes your idea from concept to launch.
              </p>
            </div>
          </FadeInScale>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* connecting line */}
            <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/10 via-primary/40 to-primary/10" />
            {[
              { step: "01", title: "Discover", desc: "We dig into your goals, constraints, and opportunities." },
              { step: "02", title: "Design", desc: "Solution architecture and roadmap tailored to you." },
              { step: "03", title: "Build", desc: "Agile development with continuous check-ins." },
              { step: "04", title: "Launch & Grow", desc: "Deployment, monitoring, and ongoing optimization." },
            ].map((item, index) => (
              <FadeInScale key={item.step} delay={index * 150}>
                <div className="relative text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold shadow-lg group-hover:scale-110 group-hover:shadow-primary/50 transition-all duration-300 relative z-10">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </FadeInScale>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Industries We Serve</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Domain expertise across sectors, engineered for compliance and scale.
              </p>
            </div>
          </FadeInScale>

          <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { icon: Building2, label: "Enterprise" },
              { icon: Factory, label: "Manufacturing" },
              { icon: ShoppingBag, label: "Retail & eCom" },
              { icon: HeartPulse, label: "Healthcare" },
              { icon: Landmark, label: "Finance" },
            ].map((ind) => {
              const Icon = ind.icon
              return (
                <StaggerItem key={ind.label}>
                  <div className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl border border-border bg-card hover:border-primary/50 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full">
                    <Icon className="w-7 h-7 text-primary" />
                    <span className="text-sm font-medium text-foreground text-center">{ind.label}</span>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Why Choose A Sqaure Hub?</h2>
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
                      className={`w-16 h-16 ${item.color === "primary" ? "bg-primary/10" : "bg-accent/10"} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300`}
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

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Real results from partners who trusted us with their transformation.
              </p>
            </div>
          </FadeInScale>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "A Sqaure Hub rebuilt our cloud infrastructure and cut our operational costs by 40% in six months.",
                name: "Sarah Chen",
                role: "CTO, NexaCorp",
              },
              {
                quote:
                  "Their AI team shipped a recommendation engine that lifted our conversion rate significantly within a single quarter.",
                name: "Michael Torres",
                role: "VP Product, OrbitPay",
              },
              {
                quote:
                  "Responsive, security-minded, and genuinely invested in our success. Couldn't ask for a better partner.",
                name: "Priya Anand",
                role: "Founder, BlueStack",
              },
            ].map((t, index) => (
              <AnimatedCard key={t.name} delay={index * 150}>
                <Card className="h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative">
                  <CardContent className="pt-6">
                    <Quote className="w-8 h-8 text-primary/30 mb-4" />
                    <p className="text-muted-foreground leading-relaxed mb-6 italic">&ldquo;{t.quote}&rdquo;</p>
                    <div>
                      <div className="font-semibold text-foreground">{t.name}</div>
                      <div className="text-sm text-muted-foreground">{t.role}</div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Marquee */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <p className="text-center text-sm text-muted-foreground mb-8">Technologies we work with</p>
          </FadeInScale>
          <div className="relative flex overflow-hidden">
            <div className="flex gap-10 animate-[marquee_20s_linear_infinite_reverse] whitespace-nowrap">
              {[...Array(2)].map((_, dup) =>
                ["React", "Next.js", "AWS", "Kubernetes", "Python", "TensorFlow", "Azure", "Node.js", "PostgreSQL"].map(
                  (tech) => (
                    <span
                      key={`${tech}-${dup}`}
                      className="px-5 py-2 rounded-full border border-border text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ),
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute -top-16 -left-16 w-72 h-72 bg-primary-foreground/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute -bottom-16 -right-16 w-72 h-72 bg-primary-foreground/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeInScale>
            <Rocket className="w-10 h-10 mx-auto mb-6 animate-bounce" />
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">Ready to Transform Your Business?</h2>
            <p className="text-xl mb-8 leading-relaxed opacity-90">
              Let&apos;s discuss how our innovative solutions can drive your digital transformation journey.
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