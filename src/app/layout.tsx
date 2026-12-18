import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"

import { CartProvider } from "@/components/cart/cart-provider"
import { CartSheet } from "@/components/cart/cart-sheet"
import { Toaster } from "@/components/ui/sonner"
import { site } from "@/lib/site"
import "./globals.css"

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] })

export const metadata: Metadata = {
  title: `${site.name} | SuperBox sales & installation in St. Louis`,
  description: site.description,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <CartProvider>
          {children}
          <CartSheet />
          <Toaster position="bottom-center" richColors />
        </CartProvider>
      </body>
    </html>
  )
}
