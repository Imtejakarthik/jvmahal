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
  title: "JV Mahal A/C Hall - Premium Event Venue in Aruppukottai",
  description:
    "JV Mahal A/C Hall is a premier event venue in Aruppukottai, Tamil Nadu. Host your wedding, corporate event, or celebration with 500+ capacity, modular kitchen, and modern amenities.",
  keywords:
    "event venue Aruppukottai, wedding hall Tamil Nadu, banquet hall, corporate event venue, function hall, celebration venue",
  openGraph: {
    title: "JV Mahal A/C Hall - Premium Event Venue",
    description:
      "Premier event venue in Aruppukottai with state-of-the-art facilities, modular kitchen, and capacity for 500+ guests.",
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
