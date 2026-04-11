"use client"

import { useEffect, useState } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Pencil, Trash2 } from "lucide-react"

export default function AdminPortfolioPage() {
  const [portfolio, setPortfolio] = useState<any[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<any>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    client: "",
    category: "",
    description: "",
    technologies: "",
    date: "",
    link: "",
    image: "",
  })

  const fetchPortfolio = async () => {
    const res = await fetch("/api/portfolio")
    const data = await res.json()
    console.log("Data", data)
    if (data.success) {
      setPortfolio(data.data)
    }
  }

  useEffect(() => {
    fetchPortfolio()
  }, [])

  const handleAdd = () => {
    setEditingProject(null)
    setSelectedFile(null)
    setFormData({
      title: "",
      client: "",
      category: "",
      description: "",
      technologies: "",
      date: "",
      link: "",
      image: "",
    })
    setIsOpen(true)
  }

  const handleEdit = (project: any) => {
    setEditingProject(project)
    setSelectedFile(null)
    setFormData({
      title: project.title,
      client: project.client,
      category: project.category,
      description: project.description,
      // ✅ Join array back to comma-separated string for the input field
      technologies: Array.isArray(project.technologies)
        ? project.technologies.join(", ")
        : project.technologies,
      date: project.date,
      link: project.link || "",
      image: project.image || "",
    })
    setIsOpen(true)
  }

  const handleDelete = async (id: string) => {
   
    if (confirm("Are you sure you want to delete this project?")) {
      // ✅ Use _id (MongoDB) and call DELETE API
      const res = await fetch(`/api/portfolio/${id}`, { method: "DELETE" })
      const data = await res.json()
      if (data.success) {
        fetchPortfolio()
      }
    }
  }

  const handleSave = async () => {
    const form = new FormData()

    // ✅ Append all text fields
    form.append("title", formData.title)
    form.append("client", formData.client)
    form.append("category", formData.category)
    form.append("description", formData.description)
    form.append("date", formData.date)
    form.append("technologies", formData.technologies) // send as comma-separated string
    form.append("link", formData.link || "#")

    // ✅ Split technologies string into array items — send each separately
    const techArray = formData.technologies
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
    techArray.forEach((tech) => form.append("technologies[]", tech))

    // ✅ Only append image if a new file was selected
    if (selectedFile) {
      form.append("image", selectedFile)
    }

    let res
    if (editingProject) {
      res = await fetch(`/api/portfolio/${editingProject._id}`, {
        method: "PUT",
        body: form,
      })
    } else {
      res = await fetch("/api/portfolio", {
        method: "POST",
        body: form,
      })
    }

    const data = await res.json()
    if (data.success) {
      fetchPortfolio()
      setIsOpen(false)
    } else {
      alert(data.message || "Something went wrong.")
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Portfolio Management</h1>
              <p className="text-muted-foreground">Manage your portfolio projects.</p>
            </div>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleAdd}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Project
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingProject ? "Edit Project" : "Add New Project"}</DialogTitle>
                  <DialogDescription>
                    {editingProject ? "Update the project details below." : "Fill in the details for the new project."}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Project Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter project title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="client">Client Name</Label>
                    <Input
                      id="client"
                      value={formData.client}
                      onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                      placeholder="Enter client name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Cloud Computing">Cloud Computing</SelectItem>
                        <SelectItem value="AI/ML Solutions">AI/ML Solutions</SelectItem>
                        <SelectItem value="Cybersecurity">Cybersecurity</SelectItem>
                        <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
                        <SelectItem value="Custom Software">Custom Software</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Enter project description"
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="technologies">Technologies (comma separated)</Label>
                    <Input
                      id="technologies"
                      value={formData.technologies}
                      onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                      placeholder="React, Node.js, AWS"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date">Year</Label>
                    <Input
                      id="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      placeholder="2024"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="link">Project Link</Label>
                    <Input
                      id="link"
                      value={formData.link}
                      onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                      placeholder="https://example.com"
                    />
                  </div>
             <div className="space-y-2">
  <Label htmlFor="image">Project Image</Label>
  {editingProject?.image && (
    <div className="flex items-center gap-3 p-3 border rounded-lg bg-muted/40">
      <img
        src={editingProject.image}
        alt="Current project"
        className="w-14 h-14 object-cover rounded-md border"
      />
      <div className="text-sm text-muted-foreground">
        <p className="font-medium text-foreground">Current image</p>
        <p>Upload a new file to replace it</p>
      </div>
    </div>
  )}
  <Input
    id="image"
    type="file"
    accept="image/*"
    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
  />
</div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>Save Project</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Projects</CardTitle>
              <CardDescription>A list of all portfolio projects.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Technologies</TableHead>
                    <TableHead>Year</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {portfolio.map((project) => (
                    // ✅ Use _id as the key
                    <TableRow key={project._id}>
                      <TableCell className="font-medium">{project.title}</TableCell>
                      <TableCell>{project.client}</TableCell>
                      <TableCell>{project.category}</TableCell>
                      {/* ✅ Display array as comma-separated string */}
                      <TableCell className="text-sm">
                        {Array.isArray(project.technologies)
                          ? project.technologies.join(", ")
                          : project.technologies}
                      </TableCell>
                      <TableCell>{project.date}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(project)}>
                            <Pencil className="w-4 h-4" />
                          </Button>
                          {/* ✅ Pass _id to handleDelete */}
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(project._id)}>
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