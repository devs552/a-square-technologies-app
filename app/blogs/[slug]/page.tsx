"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, User, ArrowLeft, ArrowRight } from "lucide-react"
import { AnimatedCard, FadeInScale } from "@/components/animated-card"
import { FloatingParticles } from "@/components/floating-particles"

export default function BlogDetailPage() {
  const { slug } = useParams()
  const [blog, setBlog] = useState<any>(null)
  const [relatedPosts, setRelatedPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (slug) fetchBlog()
  }, [slug])

  const fetchBlog = async () => {
    try {
      setLoading(true)
      const res = await fetch(`/api/blogs/slug/${slug}`)
      const data = await res.json()

      if (data.success) {
        setBlog(data.data)
        fetchRelated(data.data.category, data.data._id)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchRelated = async (category: string, excludeId: string) => {
    try {
      const res = await fetch(`/api/blogs?category=${encodeURIComponent(category)}&exclude=${excludeId}&limit=3`)
      const data = await res.json()
      if (data.success) setRelatedPosts(data.data)
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="space-y-4 w-full max-w-3xl px-8">
            <div className="h-8 bg-muted rounded animate-pulse w-3/4" />
            <div className="h-4 bg-muted rounded animate-pulse w-1/2" />
            <div className="h-64 bg-muted rounded animate-pulse w-full" />
            <div className="space-y-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-4 bg-muted rounded animate-pulse" style={{ width: `${90 - i * 5}%` }} />
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Post Not Found</h1>
            <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-0 overflow-hidden bg-gradient-to-b from-accent/5 to-background">
        <div className="absolute inset-0 opacity-20">
          <FloatingParticles />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeInScale>
            {/* Back link */}
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <Badge variant="secondary" className="mb-4 ml-4">
              {blog.category}
            </Badge>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance leading-tight">
              {blog.title}
            </h1>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {blog.excerpt}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground mb-10 pb-8 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-xs">
                  {blog.author?.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium text-foreground">{blog.author}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {blog.date || new Date(blog.createdAt).toLocaleDateString("en-US", {
                  year: "numeric", month: "long", day: "numeric",
                })}
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {blog.readTime}
              </div>
            </div>
          </FadeInScale>
        </div>

        {/* Cover Image */}
        {blog.image && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <AnimatedCard delay={100}>
              <div className="rounded-xl overflow-hidden h-72 sm:h-96 w-full">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedCard>
          </div>
        )}
      </section>

      {/* Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12">

            {/* Main article body */}
            <AnimatedCard delay={200}>
              <article
                className="prose prose-neutral dark:prose-invert max-w-none
                  prose-headings:font-bold prose-headings:text-foreground
                  prose-p:text-muted-foreground prose-p:leading-relaxed
                  prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                  prose-img:rounded-xl prose-img:w-full
                  prose-code:text-primary prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
                  prose-blockquote:border-primary prose-blockquote:text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: blog.excerpt || "<p>No content available.</p>" }}
              />
            </AnimatedCard>

            {/* Sidebar */}
            <aside className="space-y-6">

              {/* Author card */}
              <AnimatedCard delay={300}>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                        {blog.author?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{blog.author}</p>
                        <p className="text-xs text-muted-foreground">Author</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedCard>

              {/* Article info */}
              <AnimatedCard delay={400}>
                <Card>
                  <CardContent className="pt-6 space-y-3">
                    <h3 className="font-semibold text-foreground text-sm uppercase tracking-wide">
                      Article Info
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Category</span>
                        <Badge variant="secondary" className="text-xs">{blog.category}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Published</span>
                        <span className="text-foreground">
                          {blog.date || new Date(blog.createdAt).toLocaleDateString("en-US", {
                            month: "short", day: "numeric", year: "numeric",
                          })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Read time</span>
                        <span className="text-foreground">{blog.readTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedCard>

            </aside>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border bg-accent/5">
          <div className="max-w-7xl mx-auto">
            <FadeInScale>
              <h2 className="text-2xl font-bold text-foreground mb-10">Related Articles</h2>
            </FadeInScale>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((post, index) => (
                <AnimatedCard key={post._id} delay={index * 100}>
                  <Card className="overflow-hidden hover:shadow-xl hover:scale-[1.02] transition-all duration-300 h-full">
                    <div className="relative h-48 w-full overflow-hidden group">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <CardContent className="pt-4">
                      <Badge variant="secondary" className="mb-2 text-xs">{post.category}</Badge>
                      <h3 className="font-bold text-foreground mb-2 line-clamp-2">{post.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </div>
                        <Link
                          href={`/blogs/${post.slug}`}
                          className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition-colors text-sm font-semibold group"
                        >
                          Read <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  )
}