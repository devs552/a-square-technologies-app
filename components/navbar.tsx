"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Zap } from "lucide-react"
import { Logo3D } from "./3d-logo"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blogs", label: "Blogs" },
  { href: "/hiring", label: "Careers" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const pathname = usePathname()

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <motion.nav
      initial={reduceMotion ? false : { y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
    >
      <div className="nav-3d-shell relative mx-auto max-w-[88rem] rounded-[1.35rem] border border-cyan-300/20 bg-[#07070f]/78 shadow-[0_18px_70px_-32px_rgba(0,240,255,.55),0_12px_45px_-34px_rgba(255,43,214,.5)] backdrop-blur-2xl">
        <div className="absolute inset-x-[12%] top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent" />
        <div className="relative flex h-16 items-center justify-between px-3 sm:px-5">
          <Link href="/" className="nav-logo-3d flex items-center gap-2" aria-label="A Sqaure Hub home">
            <div className="relative">
              <Logo3D className="h-14 w-14" />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_12px_#39ff14]" />
            </div>
            <span className="hidden text-base font-bold text-foreground neon-heading sm:inline lg:text-lg">
              A Sqaure Hub
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-active={isActive(link.href)}
                className="nav-link-3d rounded-lg px-3 py-2 text-sm font-medium text-slate-300"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="ml-2">
              <Button size="sm" className="gap-2">
                <Zap className="h-3.5 w-3.5" />
                Contact Us
              </Button>
            </Link>
          </div>

          <motion.button
            whileTap={reduceMotion ? undefined : { scale: 0.92, rotate: 5 }}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/35 bg-cyan-300/10 text-cyan-200 shadow-[0_0_18px_rgba(0,240,255,.18)] lg:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden border-t border-cyan-300/15 lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4">
                {links.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduceMotion ? 0 : index * 0.035 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      data-active={isActive(link.href)}
                      className="block rounded-xl border border-transparent bg-white/[0.025] px-3 py-2.5 text-sm text-slate-300 transition-[border-color,background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-cyan-300/25 hover:bg-cyan-300/10 hover:text-cyan-200 data-[active=true]:border-cyan-300/35 data-[active=true]:bg-cyan-300/10 data-[active=true]:text-cyan-200"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <Link href="/contact" onClick={() => setIsOpen(false)} className="col-span-2 sm:col-span-4">
                  <Button className="w-full">
                    <Zap className="h-4 w-4" />
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
