'use client'
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, ArrowRight } from "lucide-react"
import { AnimatedCard, FadeInScale } from "@/components/animated-card"
import { FloatingParticles } from "@/components/floating-particles"
import { useEffect, useState } from "react"

// Sample blog data


export default function BlogsPage() {
  const [blogPosts, setBlogPosts] = useState<any>([])
  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/blogs");
      const data = await res.json();
      if (data.success) {
        setBlogPosts(data.data);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-accent/5 to-background overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <FloatingParticles />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <FadeInScale>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">Our Blog</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Insights, trends, and best practices from our technology experts.
            </p>
          </FadeInScale>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <div className="mb-6">
              <Badge className="bg-primary text-primary-foreground">Featured Post</Badge>
            </div>
          </FadeInScale>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <AnimatedCard delay={100}>
              <div className="relative h-96 rounded-lg overflow-hidden group">
                <img
                  src={blogPosts[0]?.image || "/placeholder.svg"}
                  alt={blogPosts[0]?.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </AnimatedCard>
            <AnimatedCard delay={200}>
              <div>
                <Badge variant="secondary" className="mb-4">
                  {blogPosts[0]?.category}
                </Badge>
                <h2 className="text-3xl font-bold text-foreground mb-4">{blogPosts[0]?.title}</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed text-lg">{blogPosts[0]?.excerpt}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {blogPosts[0]?.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {blogPosts[0]?.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {blogPosts[0]?.readTime}
                  </div>
                </div>
                <Link
                  href={`/blogs/${blogPosts[0]?.slug}`}
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold group"
                >
                  Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeInScale>
            <h2 className="text-3xl font-bold text-foreground mb-12">Latest Articles</h2>
          </FadeInScale>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post :any, index:any) => (
              <AnimatedCard key={post._id} delay={index * 100}>
                <Card className="overflow-hidden hover:shadow-xl hover:scale-[1.02] transition-all duration-300 h-full">
                  <div className="relative h-48 w-full overflow-hidden group">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <CardHeader>
                    <Badge variant="secondary" className="w-fit mb-2 hover:scale-110 transition-transform">
                      {post.category}
                    </Badge>
                    <CardTitle className="text-xl line-clamp-2">{post.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </div>
                    </div>
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-semibold group"
                    >
                      Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </CardContent>
                </Card>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
