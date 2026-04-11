"use client"

import { useEffect, useState } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Pencil, Trash2 } from "lucide-react"

// Sample gallery data


export default function AdminGalleryPage() {
const [gallery, setGallery] = useState<any[]>([])
const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    image: "",
  })

  const handleAdd = () => {
    setEditingItem(null)
    setFormData({ title: "", category: "", image: "" })
    setIsOpen(true)
  }

  const handleEdit = (item: any) => {
    setEditingItem(item)
    setFormData({
      title: item.title,
      category: item.category,
      image: item.image,
    })
    setIsOpen(true)
  }

const handleDelete = async (id: string) => {
  if (!confirm("Delete this image?")) return

  await fetch(`/api/gallery/${id}`, {
    method: "DELETE",
  })

  fetchGallery()
}

const handleSave = async () => {
  const form = new FormData()

  form.append("title", formData.title)
  form.append("category", formData.category)

  if (selectedFile) {
    form.append("image", selectedFile)
  }

  let res

  if (editingItem) {
    res = await fetch(`/api/gallery/${editingItem._id}`, {
      method: "PUT",
      body: form,
    })
  } else {
    res = await fetch("/api/gallery", {
      method: "POST",
      body: form,
    })
  }

  const data = await res.json()

  if (data.success) {
    fetchGallery()
    setIsOpen(false)
    setSelectedFile(null)
  }
}
const fetchGallery = async () => {
  const res = await fetch("/api/gallery")
  const data = await res.json()

  if (data.success) setGallery(data.data)
}

useEffect(() => {
  fetchGallery()
}, [])
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Gallery Management</h1>
              <p className="text-muted-foreground">Manage your gallery images and albums.</p>
            </div>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleAdd}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Image
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>{editingItem ? "Edit Image" : "Add New Image"}</DialogTitle>
                  <DialogDescription>
                    {editingItem ? "Update the image details below." : "Fill in the details for the new image."}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter image title"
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
                        <SelectItem value="Office">Office</SelectItem>
                        <SelectItem value="Team">Team</SelectItem>
                        <SelectItem value="Events">Events</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="image">Image URL</Label>
                   <Input
                   id="image"
  type="file"
  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
/>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>Save Image</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Gallery Images</CardTitle>
              <CardDescription>A list of all images in the gallery.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {gallery.map((item) => (
                  <div key={item._id} className="group relative border border-border rounded-lg overflow-hidden">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 bg-card">
                      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.category}</p>
                    </div>
                    <div className="absolute top-2 right-2 flex gap-2">
                      <Button variant="secondary" size="icon" onClick={() => handleEdit(item)}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button variant="secondary" size="icon" onClick={() => handleDelete(item._id)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
