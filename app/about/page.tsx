"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Twitter } from "lucide-react"
import { FloatingParticles } from "@/components/floating-particles"
import { motion, useReducedMotion } from "framer-motion"

export default function AboutPage() {
  const reduceMotion = useReducedMotion()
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
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-[10%] top-[24%] h-56 w-56 rounded-full border border-cyan-400/20 animate-pulse" />
          <div className="absolute right-[8%] top-[18%] h-72 w-72 rounded-full border border-fuchsia-400/20 animate-pulse" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center space-y-6"
            initial={reduceMotion ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex rounded-full border border-cyan-300/40 bg-cyan-300/5 px-4 py-2 text-sm text-cyan-300 shadow-[0_0_18px_rgba(0,240,255,.18)]">
              Engineering ideas into digital impact
            </div>
            <h1 className="neon-heading text-4xl md:text-7xl font-bold text-balance">
              About <span className="neon-text">A Sqaure Hub</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto text-pretty leading-relaxed">
              We are a multidisciplinary technology studio creating secure platforms, intelligent products, and scalable
              digital experiences for businesses ready to move beyond ordinary.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            {[
              ["15+", "Years of innovation"],
              ["500+", "Products delivered"],
              ["250+", "Global clients"],
              ["24/7", "Engineering support"],
            ].map(([value, label]) => (
              <div key={label} className="glass-panel neon-rgb-border rounded-2xl p-5 text-center">
                <div className="text-2xl md:text-3xl font-bold text-cyan-300">{value}</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-card/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-6"
              initial={reduceMotion ? false : { opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded in 2010, A Sqaure Hub began with a simple mission: to empower businesses through
                innovative technology solutions. What started as a small team of passionate developers has grown into a
                full-service technology partner serving clients worldwide.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we specialize in cloud computing, AI/ML solutions, cybersecurity, digital marketing, and custom
                software development. Our commitment to excellence and customer satisfaction has made us a trusted name
                in the industry.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From first sketch to global scale, we combine strategy, design, engineering, security, and data into one
                connected delivery model. Every engagement is built around measurable outcomes, transparent collaboration,
                and technology that stays useful long after launch.
              </p>
            </motion.div>
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
            >
              <img
                src="/modern-tech-office-workspace-with-computers-and-co.jpg"
                alt="A Sqaure Hub Office"
                className="neon-rgb-border rounded-2xl shadow-2xl w-full h-[400px] object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card
              className="glass-panel neon-rgb-border hover:-translate-y-2 transition-transform duration-300"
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
              className="glass-panel neon-rgb-border hover:-translate-y-2 transition-transform duration-300"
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
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Leadership</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The visionaries behind A Sqaure Hub
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card
                key={member._id}
                className="glass-panel neon-rgb-border overflow-hidden transition-transform duration-300 hover:-translate-y-2"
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
          <div className="text-center mb-16">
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
                className="glass-panel neon-rgb-border transition-transform duration-300 hover:-translate-y-2"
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
