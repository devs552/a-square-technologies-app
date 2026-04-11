"use client"

import { useEffect, useState } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Pencil, Trash2, Users, Eye } from "lucide-react"
import Link from "next/link"

export default function AdminHiringPage() {
  const [jobs, setJobs]             = useState<any[]>([])
  const [isOpen, setIsOpen]         = useState(false)
  const [editingJob, setEditingJob] = useState<any>(null)
  const [formData, setFormData]     = useState({
    title: "", department: "", location: "", type: "",
    experience: "", salary: "", description: "", isActive: "true",
  })

  const fetchJobs = async () => {
    const res  = await fetch("/api/jobs/all")
    const data = await res.json()
    if (data.success) setJobs(data.data)
  }

  useEffect(() => { fetchJobs() }, [])

  const handleAdd = () => {
    setEditingJob(null)
    setFormData({ title: "", department: "", location: "", type: "", experience: "", salary: "", description: "", isActive: "true" })
    setIsOpen(true)
  }

  const handleEdit = (job: any) => {
    setEditingJob(job)
    setFormData({
      title: job.title, department: job.department, location: job.location,
      type: job.type, experience: job.experience, salary: job.salary,
      description: job.description, isActive: String(job.isActive),
    })
    setIsOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this position?")) return
    await fetch(`/api/jobs/${id}`, { method: "DELETE" })
    fetchJobs()
  }

  const handleSave = async () => {
    const body = { ...formData, isActive: formData.isActive === "true" }
    const res  = await fetch(
      editingJob ? `/api/jobs/${editingJob._id}` : "/api/jobs",
      { method: editingJob ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
    )
    const data = await res.json()
    if (data.success) { fetchJobs(); setIsOpen(false) }
    else alert(data.message || "Something went wrong.")
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">

          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Hiring Management</h1>
              <p className="text-muted-foreground">Manage open positions and view applications.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/admin/applications">
                <Button variant="outline">
                  <Users className="w-4 h-4 mr-2" /> View Applications
                </Button>
              </Link>
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <Button onClick={handleAdd}><Plus className="w-4 h-4 mr-2" />Add Position</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[680px] max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingJob ? "Edit Position" : "Add New Position"}</DialogTitle>
                    <DialogDescription>
                      {editingJob ? "Update the job position details." : "Fill in the details for the new position."}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label>Job Title</Label>
                      <Input placeholder="e.g. Senior Full Stack Developer" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Department</Label>
                        <Select value={formData.department} onValueChange={(v) => setFormData({ ...formData, department: v })}>
                          <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                          <SelectContent>
                            {["Engineering","Data Science","Security","Marketing","Design","Product","Operations"].map(d => (
                              <SelectItem key={d} value={d}>{d}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Job Type</Label>
                        <Select value={formData.type} onValueChange={(v) => setFormData({ ...formData, type: v })}>
                          <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                          <SelectContent>
                            {["Full-time","Part-time","Contract","Internship","Freelance"].map(t => (
                              <SelectItem key={t} value={t}>{t}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Location</Label>
                      <Input placeholder="e.g. Remote / New York, NY" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Experience Required</Label>
                        <Input placeholder="e.g. 3+ years" value={formData.experience} onChange={(e) => setFormData({ ...formData, experience: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Salary Range</Label>
                        <Input placeholder="e.g. $80K - $120K" value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: e.target.value })} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea placeholder="Describe the role and responsibilities..." value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={4} />
                    </div>
                    <div className="space-y-2">
                      <Label>Status</Label>
                      <Select value={formData.isActive} onValueChange={(v) => setFormData({ ...formData, isActive: v })}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="true">Active</SelectItem>
                          <SelectItem value="false">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                    <Button onClick={handleSave}>Save Position</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Positions</CardTitle>
              <CardDescription>Manage job openings shown on the careers page.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Experience</TableHead>
                    <TableHead>Salary</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[120px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobs.map((job) => (
                    <TableRow key={job._id}>
                      <TableCell className="font-medium">{job.title}</TableCell>
                      <TableCell><Badge variant="secondary">{job.department}</Badge></TableCell>
                      <TableCell className="text-sm text-muted-foreground">{job.location}</TableCell>
                      <TableCell className="text-sm">{job.type}</TableCell>
                      <TableCell className="text-sm">{job.experience}</TableCell>
                      <TableCell className="text-sm">{job.salary}</TableCell>
                      <TableCell>
                        <Badge variant={job.isActive ? "default" : "secondary"}>
                          {job.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Link href={`/admin/applications?jobId=${job._id}`}>
                            <Button variant="ghost" size="icon" title="View Applications">
                              <Users className="w-4 h-4" />
                            </Button>
                          </Link>
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(job)}>
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(job._id)}>
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}