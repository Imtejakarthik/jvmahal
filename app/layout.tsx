import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Jv Mahal Heritage Palace - Luxury South Indian Hotel",
  description:
    "Experience royal hospitality at Jv Mahal Heritage Palace, a luxury hotel rooted in South Indian tradition with palace architecture, authentic cuisine, and cultural experiences.",
  keywords:
    "luxury hotel India, heritage hotel, South Indian palace, Tamil Nadu hotel, royal hospitality, traditional hotel India",
  openGraph: {
    title: "Jv Mahal Heritage Palace - Luxury South Indian Hotel",
    description:
      "Experience royal hospitality in a 175-year-old palace with authentic South Indian architecture and cultural traditions.",
    type: "website",
  },
}

export const viewport = {
  themeColor: "#3D0C02",
  width: "device-width",
  initialScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} font-sans antialiased`}>
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
