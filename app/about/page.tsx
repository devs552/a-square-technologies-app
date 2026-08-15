"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Twitter } from "lucide-react"
import { FloatingParticles } from "@/components/floating-particles"

export default function AboutPage() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const [teamMembers, setMembers] = useState<any[]>([]);

  const fetchMembers = async () => {
    const res = await fetch("/api/team");
    const data = await res.json();  
    setMembers(data.data);
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <FloatingParticles />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            className="text-center space-y-6 opacity-0 animate-[fadeIn_0.8s_ease-out_forwards]"
            style={{ animationDelay: "0.2s" }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              About <span className="text-primary">A Square Technologies</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Building the future of technology with innovation, expertise, and dedication
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div
              className="space-y-6 opacity-0 animate-[fadeIn_0.8s_ease-out_forwards]"
              style={{ animationDelay: "0.3s" }}
            >
              <h2 className="text-3xl md:text-4xl font-bold">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded in 2010, A Square Technologies began with a simple mission: to empower businesses through
                innovative technology solutions. What started as a small team of passionate developers has grown into a
                full-service technology partner serving clients worldwide.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we specialize in cloud computing, AI/ML solutions, cybersecurity, digital marketing, and custom
                software development. Our commitment to excellence and customer satisfaction has made us a trusted name
                in the industry.
              </p>
            </div>
            <div className="opacity-0 animate-[fadeIn_0.8s_ease-out_forwards]" style={{ animationDelay: "0.4s" }}>
              <img
                src="/modern-tech-office-workspace-with-computers-and-co.jpg"
                alt="A Square Technologies Office"
                className="rounded-lg shadow-2xl w-full h-[400px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card
              className="opacity-0 animate-[fadeIn_0.8s_ease-out_forwards] hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: "0.5s" }}
            >
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To deliver cutting-edge technology solutions that drive business growth, enhance operational
                  efficiency, and create lasting value for our clients. We strive to be the trusted technology partner
                  that businesses can rely on for innovation and excellence.
                </p>
              </CardContent>
            </Card>
            <Card
              className="opacity-0 animate-[fadeIn_0.8s_ease-out_forwards] hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: "0.6s" }}
            >
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading technology solutions provider globally, recognized for our innovation, quality, and
                  commitment to customer success. We envision a future where technology seamlessly integrates with
                  business to create unprecedented opportunities for growth.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="text-center mb-16 opacity-0 animate-[fadeIn_0.8s_ease-out_forwards]"
            style={{ animationDelay: "0.2s" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Leadership</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The visionaries behind A Square Technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card
                key={member._id}
                className="opacity-0 animate-[fadeIn_0.8s_ease-out_forwards] overflow-hidden hover:shadow-2xl transition-all duration-500"
                style={{ animationDelay: `${0.3 + index * 0.2}s` }}
                onMouseEnter={() => setHoveredCard(member._id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className={`w-full h-80 object-cover transition-transform duration-700 ${
                        hoveredCard === member._id ? "scale-110" : "scale-100"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                      <p className="text-primary text-sm font-semibold">{member.designation}</p>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-muted-foreground leading-relaxed text-sm">{member.bio}</p>

                    <div>
                      <h4 className="text-sm font-semibold mb-2">Expertise</h4>
                       <div className="flex flex-wrap gap-1">
                      {member.expertise
                        .split(",")
                        
                        .map((skill:any, idx: any) => (
                          <span key={idx} className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded">
                            {skill.trim()}
                          </span>
                        ))}
                    </div>
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t">
                      <Button size="sm" variant="ghost" className="h-9" onClick={() => window.open(`mailto:${member.email}`, "_blank")}>
                        <Mail className="w-4 h-4 mr-2" />
                        Email
                      </Button>
                      <Button size="sm" variant="ghost" className="h-9" onClick={() => window.open(member.linkedin, "_blank")}  >
                        <Linkedin className="w-4 h-4 mr-2" />
                        LinkedIn
                      </Button>
                      <Button size="sm" variant="ghost" className="h-9" onClick={() => window.open(member.twitter, "_blank")}>
                        <Twitter className="w-4 h-4 mr-2" />
                        Twitter
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="text-center mb-16 opacity-0 animate-[fadeIn_0.8s_ease-out_forwards]"
            style={{ animationDelay: "0.2s" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground text-lg">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Innovation",
                description:
                  "We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions.",
              },
              {
                title: "Excellence",
                description: "We are committed to delivering the highest quality in every project and interaction.",
              },
              {
                title: "Integrity",
                description:
                  "We operate with transparency, honesty, and ethical practices in all our business dealings.",
              },
              {
                title: "Collaboration",
                description: "We believe in the power of teamwork and partnerships to achieve remarkable results.",
              },
              {
                title: "Customer Focus",
                description: "Our clients' success is our success. We prioritize their needs and exceed expectations.",
              },
              {
                title: "Continuous Learning",
                description: "We invest in our team's growth and stay ahead of industry trends and technologies.",
              },
            ].map((value, index) => (
              <Card
                key={index}
                className="opacity-0 animate-[fadeIn_0.8s_ease-out_forwards] hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
