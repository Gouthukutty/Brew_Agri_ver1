"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Sprout, Menu } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useState } from "react"
import { useCart } from "@/context/cart-context"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  { href: "/weather", label: "AI Weather" },
  { href: "/tips", label: "Seasonal Tips" },
  { href: "/blogs", label: "Blogs" },
  { href: "/shop", label: "Shop" },
  { href: "/sell", label: "Sell" },
  { href: "/contact", label: "Contact" },
  { href: "/mediscan", label: "Mediscan" },
  { href: "/admin", label: "Admin" }, // Added Admin link next to Mediscan
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-3 md:px-4 lg:px-6 h-14 flex items-center gap-3">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="h-8 w-8 rounded-full bg-[#2F6D3A] grid place-items-center shadow-sm">
            <Sprout className="h-4 w-4 text-white" />
          </div>
          <span className="font-semibold tracking-tight text-[15px] md:text-base">Brew Agri</span>
        </Link>

        {/* Center nav + CTA */}
        <nav className="hidden md:flex items-center flex-1 whitespace-nowrap gap-2 lg:gap-4 xl:gap-6 overflow-x-hidden">
          {links
            .filter((l) => l && l.href && l.label)
            .map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "text-[13px] md:text-sm font-medium text-neutral-700 hover:text-[#2F6D3A] transition-colors",
                )}
              >
                {l.label}
              </Link>
            ))}
          {/* Keep the CTA for Daily Rates */}
          <Button asChild className="ml-1 hidden lg:inline-flex h-8 rounded-full px-4 bg-[#2F6D3A] hover:bg-[#25582f]">
            <Link href="/daily-rates">Today&apos;s Rate</Link>
          </Button>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-1 ml-auto">
          <Button asChild variant="outline" className="relative bg-transparent rounded-full px-2 h-9">
            <Link href="/shop" aria-label="Open cart">
              <ShoppingCart className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -top-2 -right-2 text-xs bg-[#FFD54F] text-neutral-900 rounded-full px-1.5 py-0.5 shadow">
                  {count}
                </span>
              )}
            </Link>
          </Button>

          {/* Login / Sign up combined pill */}
          <div className="hidden md:flex items-center shrink-0">
            <div className="flex min-w-[140px] sm:min-w-[155px] rounded-full border border-[#2F6D3A] overflow-hidden text-xs sm:text-[13px]">
              <Link
                href="/auth/login"
                aria-label="Login"
                className="flex-1 text-center px-2 py-0.5 text-[#2F6D3A] hover:bg-[#2F6D3A]/10"
              >
                Login
              </Link>
              <div className="w-px bg-[#2F6D3A]/30" aria-hidden="true" />
              <Link
                href="/auth/signup"
                aria-label="Sign up"
                className="flex-1 text-center px-2 py-0.5 bg-[#FFD54F] text-neutral-900 hover:bg-[#f3c941]"
              >
                Sign up
              </Link>
            </div>
          </div>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-[#2F6D3A] grid place-items-center">
                    <Sprout className="h-4 w-4 text-white" />
                  </div>
                  {"Brew Agri"}
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 grid gap-3">
                {links
                  .filter((l) => l && l.href && l.label)
                  .map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="px-2 py-2 rounded-md hover:bg-neutral-100"
                    >
                      {l.label}
                    </Link>
                  ))}
                <div className="mt-4 grid gap-2">
                  <Link
                    href="/auth/login"
                    onClick={() => setOpen(false)}
                    className="px-3 py-2 rounded-full border border-[#2F6D3A] text-[#2F6D3A] text-center"
                  >
                    Login
                  </Link>
                  <Link
                    href="/auth/signup"
                    onClick={() => setOpen(false)}
                    className="px-3 py-2 rounded-full bg-[#FFD54F] text-neutral-900 text-center"
                  >
                    Sign up
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
