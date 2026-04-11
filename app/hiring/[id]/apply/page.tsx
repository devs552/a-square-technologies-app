"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { MapPin, Briefcase, DollarSign, ArrowLeft, Send, CheckCircle, Upload } from "lucide-react"
import { FadeInScale, AnimatedCard } from "@/components/animated-card"
import { FloatingParticles } from "@/components/floating-particles"

export default function ApplyPage() {
  const { id } = useParams()
  const router  = useRouter()
  const [job, setJob]         = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [resumeFile, setResumeFile]   = useState<File | null>(null)
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", location: "",
    experience: "", linkedin: "", portfolio: "", coverLetter: "",
  })

  useEffect(() => {
    if (id) fetch(`/api/jobs/${id}`)
      .then(r => r.json())
      .then(d => { if (d.success) setJob(d.data) })
      .finally(() => setLoading(false))
  }, [id])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!resumeFile) return alert("Please upload your resume.")
    setSubmitting(true)
    try {
      const form = new FormData()
      Object.entries(formData).forEach(([k, v]) => form.append(k, v))
      form.append("jobId",    job._id)
      form.append("jobTitle", job.title)
      form.append("resume",   resumeFile)

      const res  = await fetch("/api/applications", { method: "POST", body: form })
      const data = await res.json()
      if (data.success) setSuccess(true)
      else alert(data.message || "Something went wrong.")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center">
        <div className="space-y-4 w-full max-w-2xl px-8">
          {[...Array(5)].map((_, i) => <div key={i} className="h-12 bg-muted animate-pulse rounded" />)}
        </div>
      </div>
      <Footer />
    </div>
  )

  if (!job) return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center text-center px-4">
        <div>
          <h1 className="text-3xl font-bold mb-4">Position Not Found</h1>
          <Button onClick={() => router.push("/hiring")} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Careers
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="relative pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-accent/5 to-background overflow-hidden">
        <div className="absolute inset-0 opacity-20"><FloatingParticles /></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <FadeInScale>
            <Button variant="ghost" className="mb-6 -ml-2" onClick={() => router.push("/hiring")}>
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Careers
            </Button>
            <Badge variant="secondary" className="mb-3">{job.department}</Badge>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{job.title}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{job.location}</div>
              <div className="flex items-center gap-1.5"><Briefcase className="w-4 h-4" />{job.type} • {job.experience}</div>
              <div className="flex items-center gap-1.5"><DollarSign className="w-4 h-4" />{job.salary}</div>
            </div>
          </FadeInScale>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {success ? (
            <AnimatedCard>
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-20 text-center gap-5">
                  <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Application Submitted!</h2>
                  <p className="text-muted-foreground max-w-md">
                    Thank you for applying for <span className="font-semibold text-foreground">{job.title}</span>.
                    We'll review your application and get back to you within 5–7 business days.
                  </p>
                  <Button onClick={() => router.push("/hiring")}>
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Careers
                  </Button>
                </CardContent>
              </Card>
            </AnimatedCard>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
              {/* Form */}
              <AnimatedCard>
                <Card>
                  <CardHeader>
                    <CardTitle>Your Application</CardTitle>
                    <CardDescription>Fill in the details below to apply for this position.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input id="name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input id="email" name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone *</Label>
                          <Input id="phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleChange} required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="location">Current Location</Label>
                          <Input id="location" name="location" placeholder="City, Country" value={formData.location} onChange={handleChange} />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="experience">Years of Experience *</Label>
                        <Input id="experience" name="experience" placeholder="e.g. 5 years" value={formData.experience} onChange={handleChange} required />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label htmlFor="linkedin">LinkedIn Profile</Label>
                          <Input id="linkedin" name="linkedin" placeholder="https://linkedin.com/in/..." value={formData.linkedin} onChange={handleChange} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="portfolio">Portfolio / GitHub</Label>
                          <Input id="portfolio" name="portfolio" placeholder="https://github.com/..." value={formData.portfolio} onChange={handleChange} />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="coverLetter">Cover Letter</Label>
                        <Textarea id="coverLetter" name="coverLetter" placeholder="Tell us why you're a great fit..." value={formData.coverLetter} onChange={handleChange} rows={5} />
                      </div>

                      {/* Resume upload */}
                      <div className="space-y-2">
                        <Label htmlFor="resume">Resume / CV *</Label>
                        {resumeFile ? (
                          <div className="flex items-center gap-3 p-3 border rounded-lg bg-muted/40">
                            <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <Upload className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground truncate">{resumeFile.name}</p>
                              <p className="text-xs text-muted-foreground">{(resumeFile.size / 1024).toFixed(0)} KB</p>
                            </div>
                            <Button type="button" variant="ghost" size="sm" onClick={() => setResumeFile(null)}>Remove</Button>
                          </div>
                        ) : (
                          <label htmlFor="resume-input" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/40 transition-colors">
                            <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                            <p className="text-sm text-muted-foreground">Click to upload PDF, DOC, or DOCX</p>
                            <p className="text-xs text-muted-foreground mt-1">Max 10MB</p>
                            <input
                              id="resume-input"
                              type="file"
                              accept=".pdf,.doc,.docx"
                              className="hidden"
                              onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                            />
                          </label>
                        )}
                      </div>

                      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                        <Send className="w-4 h-4 mr-2" />
                        {submitting ? "Submitting..." : "Submit Application"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </AnimatedCard>

              {/* Job summary sidebar */}
              <aside className="space-y-4">
                <AnimatedCard delay={100}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Job Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                      {[
                        { label: "Department", value: job.department },
                        { label: "Location",   value: job.location   },
                        { label: "Type",       value: job.type       },
                        { label: "Experience", value: job.experience },
                        { label: "Salary",     value: job.salary     },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex justify-between gap-2">
                          <span className="text-muted-foreground">{label}</span>
                          <span className="font-medium text-foreground text-right">{value}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </AnimatedCard>
                <AnimatedCard delay={200}>
                  <Card>
                    <CardHeader><CardTitle className="text-base">Role Description</CardTitle></CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">{job.description}</p>
                    </CardContent>
                  </Card>
                </AnimatedCard>
              </aside>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}