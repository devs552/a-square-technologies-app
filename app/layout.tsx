import type React from "react"
import type { Metadata } from "next"
import { Inter, Orbitron } from "next/font/google"
import "./globals.css"

import ChatVisibility from "@/components/ChatVisibility"
import { EffectsToggle } from "@/components/effects-toggle"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" })

export const metadata: Metadata = {
  title: "A Sqaure Hub - Innovative Tech Solutions",
  description:
    "Leading provider of cloud computing, AI/ML solutions, cybersecurity, digital marketing, and software development services",
  generator: "Company Website",
  icons: {
    icon: [
      {
        url: "/favicon.png",
        type: "image/png",
      },
     
    ],
    apple: "/favicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${orbitron.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <ChatVisibility />
        <EffectsToggle />
      </body>
    </html>
  )
}
