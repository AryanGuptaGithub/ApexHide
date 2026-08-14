import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Lora } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { SplashScreen } from "@/components/splash-screen"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
})

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-lora",
  display: "swap",
})

export const metadata: Metadata = {
  title: "APEX HIDE - Premium Luxury Bags | Backpacks, Handbags & Luggage",
  description:
    "Discover APEX HIDE's premium collection of luxury bags including handbags, backpacks, luggage, and accessories. Unmatched quality and unforgettable impressions.",
  generator: "github.com/VarunSingh19",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-body ${lora.variable} ${playfair.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>
          <SplashScreen />
          {children}
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
