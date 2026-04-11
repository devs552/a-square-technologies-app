"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trash2, Eye, Search, ChevronLeft, ChevronRight, Mail, Phone, MapPin, Linkedin, Globe, FileText, Briefcase } from "lucide-react"

const PAGE_SIZE = 50

const STATUS_COLORS: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  new:         "default",
  reviewing:   "secondary",
  shortlisted: "outline",
  rejected:    "destructive",
}

export default function AdminApplicationsPage() {
  const searchParams = useSearchParams()
  const jobIdFilter  = searchParams.get("jobId") || ""

  const [applications, setApplications] = useState<any[]>([])
  const [total,   setTotal]   = useState(0)
  const [page,    setPage]    = useState(1)
  const [search,  setSearch]  = useState("")
  const [viewing, setViewing] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const fetchApplications = async (p = page, q = search) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: String(p), limit: String(PAGE_SIZE),
        ...(q && { search: q }),
        ...(jobIdFilter && { jobId: jobIdFilter }),
      })
      const res  = await fetch(`/api/applications?${params}`)
      const data = await res.json()
      if (data.success) { setApplications(data.data); setTotal(data.total) }
    } finally { setLoading(false) }
  }

  useEffect(() => { fetchApplications() }, [])

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value
    setSearch(q); setPage(1); fetchApplications(1, q)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this application?")) return
    await fetch(`/api/applications/${id}`, { method: "DELETE" })
    fetchApplications()
    if (viewing?._id === id) setViewing(null)
  }

  const handleStatusChange = async (id: string, status: string) => {
    const res  = await fetch(`/api/applications/${id}`, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
    const data = await res.json()
    if (data.success) {
      setApplications(prev => prev.map(a => a._id === id ? { ...a, status } : a))
      if (viewing?._id === id) setViewing({ ...viewing, status })
    }
  }

  const totalPages = Math.ceil(total / PAGE_SIZE)

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">

          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Job Applications</h1>
              <p className="text-muted-foreground">Review and manage all applicant submissions.</p>
            </div>
            <Badge variant="secondary" className="text-sm px-4 py-2">{total} total applications</Badge>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <CardTitle>All Applications</CardTitle>
                  <CardDescription>
                    Showing {applications.length} of {total} — page {page} of {totalPages || 1}
                  </CardDescription>
                </div>
                <div className="relative w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search by name, email, role..." className="pl-9" value={search} onChange={handleSearch} />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3 py-4">
                  {[...Array(6)].map((_, i) => <div key={i} className="h-10 bg-muted animate-pulse rounded" />)}
                </div>
              ) : applications.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">No applications found.</div>
              ) : (
                <>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>#</TableHead>
                        <TableHead>Applicant</TableHead>
                        <TableHead>Role Applied</TableHead>
                        <TableHead>Experience</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Applied On</TableHead>
                        <TableHead className="w-[100px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {applications.map((app, index) => (
                        <TableRow key={app._id}>
                          <TableCell className="text-muted-foreground text-sm">
                            {(page - 1) * PAGE_SIZE + index + 1}
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium text-foreground">{app.name}</p>
                              <p className="text-xs text-muted-foreground">{app.email}</p>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm font-medium">{app.jobTitle}</TableCell>
                          <TableCell className="text-sm">{app.experience}</TableCell>
                          <TableCell>
                            <Select value={app.status} onValueChange={(v) => handleStatusChange(app._id, v)}>
                              <SelectTrigger className="h-7 w-32 text-xs">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="new">New</SelectItem>
                                <SelectItem value="reviewing">Reviewing</SelectItem>
                                <SelectItem value="shortlisted">Shortlisted</SelectItem>
                                <SelectItem value="rejected">Rejected</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {new Date(app.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="icon" onClick={() => setViewing(app)}>
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="icon" onClick={() => handleDelete(app._id)}>
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  {totalPages > 1 && (
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground">Page {page} of {totalPages}</p>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => { setPage(p => p - 1); fetchApplications(page - 1, search) }} disabled={page === 1}>
                          <ChevronLeft className="w-4 h-4 mr-1" />Previous
                        </Button>
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                          const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i
                          return (
                            <Button key={p} variant={p === page ? "default" : "outline"} size="sm" className="w-9"
                              onClick={() => { setPage(p); fetchApplications(p, search) }}>
                              {p}
                            </Button>
                          )
                        })}
                        <Button variant="outline" size="sm" onClick={() => { setPage(p => p + 1); fetchApplications(page + 1, search) }} disabled={page === totalPages}>
                          Next<ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Application Detail Dialog */}
      <Dialog open={!!viewing} onOpenChange={() => setViewing(null)}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Application Details</DialogTitle>
          </DialogHeader>
          {viewing && (
            <div className="space-y-5 pt-2">
              {/* Header */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg flex-shrink-0">
                    {viewing.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-lg">{viewing.name}</p>
                    <p className="text-sm text-muted-foreground">Applied for: <span className="font-medium text-foreground">{viewing.jobTitle}</span></p>
                  </div>
                </div>
                <Select value={viewing.status} onValueChange={(v) => handleStatusChange(viewing._id, v)}>
                  <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="reviewing">Reviewing</SelectItem>
                    <SelectItem value="shortlisted">Shortlisted</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Contact details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: Mail,   label: "Email",    value: viewing.email    },
                  { icon: Phone,  label: "Phone",    value: viewing.phone    },
                  { icon: MapPin, label: "Location", value: viewing.location },
                  { icon: Briefcase, label: "Experience", value: viewing.experience },
                ].map(({ icon: Icon, label, value }) => value ? (
                  <div key={label} className="flex items-center gap-2 p-3 rounded-lg bg-muted/40 border border-border">
                    <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">{label}</p>
                      <p className="text-sm font-medium text-foreground truncate">{value}</p>
                    </div>
                  </div>
                ) : null)}
              </div>

              {/* Links */}
              {(viewing.linkedin || viewing.portfolio) && (
                <div className="flex gap-3 flex-wrap">
                  {viewing.linkedin && (
                    <Button variant="outline" size="sm" onClick={() => window.open(viewing.linkedin, "_blank")}>
                      <Linkedin className="w-4 h-4 mr-2" />LinkedIn
                    </Button>
                  )}
                  {viewing.portfolio && (
                    <Button variant="outline" size="sm" onClick={() => window.open(viewing.portfolio, "_blank")}>
                      <Globe className="w-4 h-4 mr-2" />Portfolio
                    </Button>
                  )}
                </div>
              )}

              {/* Cover letter */}
              {viewing.coverLetter && (
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Cover Letter</p>
                  <div className="p-4 rounded-lg bg-muted/40 border border-border">
                    <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{viewing.coverLetter}</p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button className="flex-1" onClick={() => window.open(viewing.resume, "_blank")}>
                  <FileText className="w-4 h-4 mr-2" />View Resume
                </Button>
                <Button variant="outline" onClick={() => window.open(`mailto:${viewing.email}?subject=Re: Your application for ${viewing.jobTitle}`)}>
                  <Mail className="w-4 h-4 mr-2" />Reply
                </Button>
                <Button variant="destructive" onClick={() => handleDelete(viewing._id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}