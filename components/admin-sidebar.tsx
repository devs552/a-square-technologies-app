"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Briefcase,
  FolderKanban,
  Images,
  FileText,
  Users,
  Settings,
  LogOut,
  UsersRound,
  Contact,
} from "lucide-react"

const navItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/services", icon: Briefcase, label: "Services" },
  { href: "/admin/portfolio", icon: FolderKanban, label: "Portfolio" },
  { href: "/admin/gallery", icon: Images, label: "Gallery" },
  { href: "/admin/blogs", icon: FileText, label: "Blogs" },
  { href: "/admin/team", icon: UsersRound, label: "Team" },
  { href: "/admin/users", icon: Users, label: "Users" },
  { href: "/admin/contacts", icon: Contact, label: "Contact Us" },
  {href: "/admin/hiring", icon: Briefcase, label: "Hiring"},
  {href: "/admin/applications", icon: FileText, label: "Applications"},
  {href: "/admin/chat", icon: FolderKanban, label: "Chat"},
  { href: "/admin/settings", icon: Settings, label: "Settings" },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("adminToken")
    localStorage.removeItem("adminEmail")
    router.push("/admin/login")
  }

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-card border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">A²</span>
          </div>
          <div>
            <h2 className="font-bold text-foreground">Admin Panel</h2>
            <p className="text-xs text-muted-foreground">A Square Tech</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors w-full"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  )
}
