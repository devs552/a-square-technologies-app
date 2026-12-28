"use client"

import { useEffect, useState } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Trash2, Eye, Search, ChevronLeft, ChevronRight, Mail, Phone, Building2 } from "lucide-react"

const PAGE_SIZE = 50

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const [viewContact, setViewContact] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const fetchContacts = async (p = page, q = search) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: String(p),
        limit: String(PAGE_SIZE),
        ...(q && { search: q }),
      })
      const res = await fetch(`/api/contact?${params}`)
      const data = await res.json()
      if (data.success) {
        setContacts(data.data)
        setTotal(data.total)
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchContacts() }, [])

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value
    setSearch(q)
    setPage(1)
    fetchContacts(1, q)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this contact submission?")) return
    const res = await fetch(`/api/contact/${id}`, { method: "DELETE" })
    const data = await res.json()
    if (data.success) fetchContacts()
  }

  const handlePageChange = (newPage: number) => {
    setPage(newPage)
    fetchContacts(newPage, search)
  }

  const totalPages = Math.ceil(total / PAGE_SIZE)

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Contact Submissions</h1>
              <p className="text-muted-foreground">View and manage all contact form submissions.</p>
            </div>
            {/* stats badge */}
            <Badge variant="secondary" className="w-fit text-sm px-4 py-2">
              {total} total submissions
            </Badge>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <CardTitle>All Messages</CardTitle>
                  <CardDescription>
                    Showing {contacts.length} of {total} entries — page {page} of {totalPages || 1}
                  </CardDescription>
                </div>
                {/* Search */}
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, email..."
                    className="pl-9"
                    value={search}
                    onChange={handleSearch}
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3 py-4">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-10 bg-muted animate-pulse rounded" />
                  ))}
                </div>
              ) : contacts.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  No contact submissions found.
                </div>
              ) : (
                <>
                  <div className="w-full overflow-x-auto rounded-lg border border-border">
                  <Table className="min-w-[900px]">
                    <TableHeader>
                      <TableRow>
                        <TableHead>#</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="w-[100px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contacts.map((contact, index) => (
                        <TableRow key={contact._id}>
                          <TableCell className="text-muted-foreground text-sm">
                            {(page - 1) * PAGE_SIZE + index + 1}
                          </TableCell>
                          <TableCell className="font-medium">{contact.name}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{contact.email}</TableCell>
                          <TableCell className="text-sm">{contact.phone || "—"}</TableCell>
                          <TableCell className="text-sm">{contact.company || "—"}</TableCell>
                          <TableCell className="text-sm max-w-[160px]">
                            <p className="truncate">{contact.subject}</p>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {new Date(contact.createdAt).toLocaleDateString("en-US", {
                              month: "short", day: "numeric", year: "numeric",
                            })}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                title="View"
                                onClick={() => setViewContact(contact)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                title="Delete"
                                onClick={() => handleDelete(contact._id)}
                              >
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mt-6 pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground">
                        Page {page} of {totalPages}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePageChange(page - 1)}
                          disabled={page === 1}
                        >
                          <ChevronLeft className="w-4 h-4 mr-1" />
                          Previous
                        </Button>
                        {/* Page number pills */}
                        <div className="flex items-center gap-1">
                          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                            const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i
                            return (
                              <Button
                                key={p}
                                variant={p === page ? "default" : "outline"}
                                size="sm"
                                className="w-9"
                                onClick={() => handlePageChange(p)}
                              >
                                {p}
                              </Button>
                            )
                          })}
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePageChange(page + 1)}
                          disabled={page === totalPages}
                        >
                          Next
                          <ChevronRight className="w-4 h-4 ml-1" />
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

      {/* View Dialog */}
      <Dialog open={!!viewContact} onOpenChange={() => setViewContact(null)}>
        <DialogContent className="w-[calc(100%-1.5rem)] max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl p-5 sm:max-w-[560px] sm:p-6">
          <DialogHeader>
            <DialogTitle>Contact Submission</DialogTitle>
          </DialogHeader>
          {viewContact && (
            <div className="space-y-5 pt-2">
              {/* Person info */}
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg flex-shrink-0">
                  {viewContact.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-lg break-words">{viewContact.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(viewContact.createdAt).toLocaleDateString("en-US", {
                      weekday: "long", year: "numeric", month: "long", day: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/40 border border-border">
                  <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-medium text-foreground break-all">{viewContact.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/40 border border-border">
                  <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="text-sm font-medium text-foreground">{viewContact.phone || "—"}</p>
                  </div>
                </div>
                {viewContact.company && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/40 border border-border sm:col-span-2">
                    <Building2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Company</p>
                      <p className="text-sm font-medium text-foreground">{viewContact.company}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Subject</p>
                <p className="text-sm font-semibold text-foreground">{viewContact.subject}</p>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Message</p>
                <div className="p-4 rounded-lg bg-muted/40 border border-border">
                  <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{viewContact.message}</p>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2 sm:flex-row">
                <Button
                  className="w-full sm:flex-1"
                  onClick={() => window.open(`mailto:${viewContact.email}?subject=Re: ${viewContact.subject}`)}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Reply via Email
                </Button>
                <Button
                  variant="destructive"
                  className="w-full sm:w-auto"
                  onClick={() => { handleDelete(viewContact._id); setViewContact(null) }}
                >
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