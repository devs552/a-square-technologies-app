import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

import ChatVisibility from "@/components/ChatVisibility"


const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "A Square Technologies - Innovative Tech Solutions",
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
    <html lang="en" className="dark">
      <body className={`font-sans antialiased`}>
        {children}
<ChatVisibility />
      </body>
    </html>
  )
}
