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
import { Plus, Pencil, Trash2, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<any[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [editingBlog, setEditingBlog] = useState<any>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    status: "draft",
    readTime: "",
    excerpt: "",
    image: "",
  })

  const fetchBlogs = async () => {
    const res = await fetch("/api/blogs")
    const data = await res.json()
    if (data.success) setBlogs(data.data)
  }

  useEffect(() => {
    fetchBlogs()
  }, [])
useEffect(() => {
  return () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
  }
}, [previewUrl])
  const generateSlug = (title: string) =>
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")

  const handleAdd = () => {
    setEditingBlog(null)
    setSelectedFile(null)
    setPreviewUrl(null)
    setFormData({
      title: "",
      author: "",
      category: "",
      status: "draft",
      readTime: "",
      excerpt: "",
      image: "",
    })
    setIsOpen(true)
  }

  const handleEdit = (blog: any) => {
    setEditingBlog(blog)
    setSelectedFile(null)
    // ✅ Show existing image as preview
    setPreviewUrl(blog.image || null)
    setFormData({
      title: blog.title,
      author: blog.author,
      category: blog.category,
      status: blog.status,
      readTime: blog.readTime || "",
      excerpt: blog.excerpt || "",
      image: blog.image || "",
    })
    setIsOpen(true)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setSelectedFile(file)
    // ✅ Generate local preview URL for newly selected file
    if (file) {
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this blog?")) return
    const res = await fetch(`/api/blogs/${id}`, { method: "DELETE" })
    const data = await res.json()
    if (data.success) fetchBlogs()
  }

const handleSave = async () => {
  try {
    const form = new FormData()

    form.append("title", formData.title)
    form.append("author", formData.author)
    form.append("category", formData.category)
    form.append("status", formData.status)
    form.append("readTime", formData.readTime)
    form.append("excerpt", formData.excerpt)

    // ✅ proper slug
    form.append("slug", generateSlug(formData.title))

    // ✅ image handling
    if (selectedFile) {
      form.append("image", selectedFile)
    } else if (editingBlog?.image) {
      form.append("image", editingBlog.image)
    }

    const res = await fetch(
      editingBlog ? `/api/blogs/${editingBlog._id}` : "/api/blogs",
      {
        method: editingBlog ? "PUT" : "POST",
        body: form,
      }
    )

    const data = await res.json()

    if (data.success) {
      fetchBlogs()
      setIsOpen(false)

      setFormData({
        title: "",
        author: "",
        category: "",
        status: "draft", // ✅ fixed
        readTime: "",
        excerpt: "",
        image: "",
      })

      setSelectedFile(null)
      setPreviewUrl(null)
      setEditingBlog(null)
    } else {
      alert(data.message || "Something went wrong.")
    }
  } catch (err) {
    console.error("SAVE ERROR:", err)
  }
}

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Blog Management</h1>
              <p className="text-muted-foreground">Manage your blog posts and articles.</p>
            </div>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleAdd}>
                  <Plus className="w-4 h-4 mr-2" />
                  New Post
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingBlog ? "Edit Blog Post" : "Create New Post"}</DialogTitle>
                  <DialogDescription>
                    {editingBlog
                      ? "Update the blog post details below."
                      : "Fill in the details for the new blog post."}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter blog title"
                    />
                    {formData.title && !editingBlog && (
                      <p className="text-xs text-muted-foreground">
                        Slug: <span className="font-mono">{generateSlug(formData.title)}</span>
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="author">Author</Label>
                    <Input
                      id="author"
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      placeholder="Author name"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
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
                          <SelectItem value="AI/ML">AI/ML</SelectItem>
                          <SelectItem value="Cybersecurity">Cybersecurity</SelectItem>
                          <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
                          <SelectItem value="Software Development">Software Development</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="status">Status</Label>
                      <Select
                        value={formData.status}
                        onValueChange={(value) => setFormData({ ...formData, status: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="draft">Draft</SelectItem>
                          <SelectItem value="published">Published</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="readTime">Read Time</Label>
                    <Input
                      id="readTime"
                      value={formData.readTime}
                      onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                      placeholder="5 min"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="excerpt">Excerpt</Label>
                    <Textarea
                      id="excerpt"
                      value={formData.excerpt}
                      onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                      placeholder="Enter a brief excerpt"
                      rows={3}
                    />
                  </div>

                  {/* ✅ Image upload with live preview */}
                  <div className="space-y-2">
                    <Label htmlFor="image">Cover Image</Label>
                    {previewUrl && (
                      <div className="relative w-full h-40 rounded-lg overflow-hidden border bg-muted/40">
                        <img
                          src={previewUrl}
                          alt="Cover preview"
                          className="w-full h-full object-cover"
                        />
                        {/* ✅ Remove / clear image button */}
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedFile(null)
                          setPreviewUrl(null) 
                          }}
                          className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white text-xs px-2 py-1 rounded"
                        >
                          {selectedFile ? "Remove new" : ""}
                        </button>
                      </div>
                    )}
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                    {editingBlog && (
                      <p className="text-xs text-muted-foreground">
                        Leave empty to keep the existing image.
                      </p>
                    )}
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>Save Post</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Blog Posts</CardTitle>
              <CardDescription>A list of all blog posts and articles.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Read Time</TableHead>
                    <TableHead className="w-[120px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {blogs.map((blog) => (
                    <TableRow key={blog._id}>
                      <TableCell className="font-medium max-w-xs">
                        {/* ✅ Show thumbnail alongside title */}
                        <div className="flex items-center gap-2">
                          {blog.image && (
                            <img
                              src={blog.image}
                              alt={blog.title}
                              className="w-8 h-8 rounded object-cover shrink-0"
                            />
                          )}
                          <p className="line-clamp-2">{blog.title}</p>
                        </div>
                      </TableCell>
                      <TableCell>{blog.author}</TableCell>
                      <TableCell className="text-sm">{blog.category}</TableCell>
                      <TableCell>
                        <Badge variant={blog.status === "published" ? "default" : "secondary"}>
                          {blog.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        {blog.date || new Date(blog.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-sm">{blog.readTime}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            title="View"
                            onClick={() => window.open(`/blogs/${blog.slug}`, "_blank")}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(blog)}>
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(blog._id)}>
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