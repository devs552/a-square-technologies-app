"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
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
  Menu,
  X,
  Sparkles,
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
  { href: "/admin/hiring", icon: Briefcase, label: "Hiring" },
  { href: "/admin/applications", icon: FileText, label: "Applications" },
  { href: "/admin/chat", icon: FolderKanban, label: "Chat" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
]

function SidebarContent({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("adminToken")
    localStorage.removeItem("adminEmail")
    router.push("/admin/login")
  }

  return (
    <>
      <div className="border-b border-cyan-300/15 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-200 shadow-[0_0_22px_rgba(0,240,255,.18)]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-heading font-bold text-foreground">A Sqaure Hub</h2>
            <p className="text-xs text-cyan-300/70">Control center</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname === item.href || pathname.startsWith(`${item.href}/`)

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-[transform,background-color,border-color,color,box-shadow] duration-300",
                isActive
                  ? "border border-cyan-300/35 bg-cyan-300/12 text-cyan-100 shadow-[0_0_20px_rgba(0,240,255,.12)]"
                  : "border border-transparent text-slate-400 hover:-translate-y-0.5 hover:border-cyan-300/15 hover:bg-white/[0.04] hover:text-cyan-200",
              )}
            >
              <Icon className={cn("h-5 w-5", isActive ? "text-cyan-300" : "text-slate-500 group-hover:text-cyan-300")} />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-cyan-300/15 p-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-slate-400 transition duration-300 hover:border-fuchsia-300/20 hover:bg-fuchsia-300/10 hover:text-fuchsia-200"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </>
  )
}

export function AdminSidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-cyan-300/15 bg-[#07070f]/92 backdrop-blur-2xl lg:flex">
        <SidebarContent pathname={pathname} />
      </aside>

      <div className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b border-cyan-300/15 bg-[#07070f]/88 px-4 backdrop-blur-2xl lg:hidden">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-cyan-300" />
          <span className="font-heading font-bold text-foreground">A Sqaure Hub</span>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-200"
          aria-label="Open admin navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close admin navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[60] bg-black/65 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-[70] flex w-[min(19rem,88vw)] flex-col border-r border-cyan-300/20 bg-[#07070f] shadow-[22px_0_65px_-35px_rgba(0,240,255,.55)] lg:hidden"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-300/25 text-cyan-200"
                aria-label="Close admin navigation"
              >
                <X className="h-4 w-4" />
              </button>
              <SidebarContent pathname={pathname} onNavigate={() => setIsOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
