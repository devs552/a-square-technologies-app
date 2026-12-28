"use client"

import type React from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react"
import { useState } from "react"
import { AnimatedCard, FadeInScale } from "@/components/animated-card"
import { FloatingParticles } from "@/components/floating-particles"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (data.success) {
        setSuccess(true)
        setFormData({ name: "", email: "", phone: "", company: "", subject: "", message: "" })
      } else {
        alert(data.message || "Something went wrong.")
      }
    } catch (err) {
      console.error(err)
      alert("Failed to send message.")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSendAnother = () => {
 console.log("Send another message clicked")
     setSuccess(false)
  //  setFormData({ name: "", email: "", phone: "", company: "", subject: "", message: "" })
   
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <FloatingParticles />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <FadeInScale>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Get In Touch With Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Have a project in mind or questions about our services? We'd love to hear from you.
            </p>
          </FadeInScale>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <AnimatedCard>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                    <CardDescription>
                      Fill out the form below and we'll get back to you within 24 hours.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {success ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                          <Send className="w-8 h-8 text-green-600 dark:text-green-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground">Message Sent!</h3>
                        <p className="text-muted-foreground max-w-sm">
                          Thank you for reaching out. We'll get back to you within 24 hours.
                        </p>
                        <Button type="button" variant="outline" onClick={handleSendAnother}>
                          Send Another Message
                        </Button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name *</Label>
                            <Input id="name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Email Address *</Label>
                            <Input id="email" name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input id="phone" name="phone" type="tel" placeholder="+92 335 5279329" value={formData.phone} onChange={handleChange} />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="company">Company Name</Label>
                            <Input id="company" name="company" placeholder="Your Company" value={formData.company} onChange={handleChange} />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="subject">Subject *</Label>
                          <Input id="subject" name="subject" placeholder="How can we help you?" value={formData.subject} onChange={handleChange} required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="message">Message *</Label>
                          <Textarea id="message" name="message" placeholder="Tell us more about your project..." value={formData.message} onChange={handleChange} rows={6} required />
                        </div>
                        <Button type="submit" size="lg" className="w-full md:w-auto hover:scale-105 transition-transform" disabled={loading}>
                          <Send className="w-4 h-4 mr-2" />
                          {loading ? "Sending..." : "Send Message"}
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </AnimatedCard>
            </div>

            <div className="space-y-6">
              <AnimatedCard delay={100}>
                <Card className="hover:shadow-lg hover:scale-[1.02] transition-all duration-300">
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                    <CardDescription>Reach out to us through any of these channels</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {[
                      { icon: MapPin, title: "Office Address", content: <>Islamabad<br />Pakistan</>, color: "primary" },
                      { icon: Phone, title: "Phone", content: <>+92 335 5279329</>, color: "accent" },
                      { icon: Mail, title: "Email", content: <>devs856546@gmail.com</>, color: "primary" },
                      { icon: Clock, title: "Business Hours", content: <>Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 4:00 PM<br />Sunday: Closed</>, color: "accent" },
                    ].map((item, index) => {
                      const Icon = item.icon
                      return (
                        <FadeInScale key={item.title} delay={index * 50}>
                          <div className="flex items-start gap-4 group">
                            <div className={`w-10 h-10 ${item.color === "primary" ? "bg-primary/10" : "bg-accent/10"} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                              <Icon className={`w-5 h-5 ${item.color === "primary" ? "text-primary" : "text-accent"}`} />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                              <p className="text-sm text-muted-foreground leading-relaxed">{item.content}</p>
                            </div>
                          </div>
                        </FadeInScale>
                      )
                    })}
                  </CardContent>
                </Card>
              </AnimatedCard>

              <AnimatedCard delay={200}>
                <Card className="bg-primary text-primary-foreground hover:shadow-lg hover:scale-[1.02] transition-all duration-300">
                  <CardHeader>
                    <CardTitle>Need Immediate Help?</CardTitle>
                    <CardDescription className="text-primary-foreground/80">
                      Our support team is available 24/7 for urgent matters.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="secondary" className="w-full hover:scale-105 transition-transform">
                      Call Support Now
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedCard>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Visit Our Office</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Stop by for a cup of coffee and let's discuss how we can help your business grow.
              </p>
            </div>
          </FadeInScale>
          <AnimatedCard delay={200}>
            <div className="bg-card rounded-lg overflow-hidden shadow-lg h-96 hover:shadow-xl transition-shadow">
              <img src="/modern-office-building-map-location.jpg" alt="Office Location Map" className="w-full h-full object-cover" />
            </div>
          </AnimatedCard>
        </div>
      </section>

      <Footer />
    </div>
  )
}