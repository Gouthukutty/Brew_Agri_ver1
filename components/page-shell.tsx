"use client"

import { type PropsWithChildren, useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CartProvider } from "@/context/cart-context"
import { Chatbot } from "@/components/chatbot"

export function PageShell({ children }: PropsWithChildren) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return (
    <CartProvider>
      {/* Brand-tinted background with soft radial accents; simple and non-distracting */}
      <div
        className="min-h-screen flex flex-col bg-[#F9F5EC] text-neutral-900"
        style={{
          backgroundImage:
            "radial-gradient(40% 40% at 15% 0%, rgba(47,109,58,0.06) 0%, rgba(47,109,58,0.00) 60%), radial-gradient(35% 35% at 85% 0%, rgba(255,213,79,0.09) 0%, rgba(255,213,79,0.00) 65%)",
        }}
      >
        <Navbar />
        <main className="flex-1">{mounted && children}</main>
        <Footer />
        {mounted && <Chatbot />}
      </div>
    </CartProvider>
  )
}
