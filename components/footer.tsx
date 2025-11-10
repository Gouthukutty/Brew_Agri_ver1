import Link from "next/link"
import { Sprout } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-[#A67B5B]/30 bg-[#F9F5EC]">
      <div className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-[#2F6D3A] grid place-items-center">
              <Sprout className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold">Brew Agri</span>
          </div>
          <p className="mt-3 text-sm text-neutral-700">
            AI‑powered insights for plantations: rates, weather, tips, and more.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium mb-2 text-neutral-900">Explore</h4>
            <ul className="space-y-1 text-sm">
              <li>
                <Link className="hover:text-[#2F6D3A]" href="/daily-rates">
                  Daily Rates
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#2F6D3A]" href="/weather">
                  AI Weather
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#2F6D3A]" href="/tips">
                  Seasonal Tips
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#2F6D3A]" href="/blogs">
                  Blogs
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2 text-neutral-900">Shop</h4>
            <ul className="space-y-1 text-sm">
              <li>
                <Link className="hover:text-[#2F6D3A]" href="/shop">
                  Products
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#2F6D3A]" href="/contact">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-sm text-neutral-700">
          <p>© {new Date().getFullYear()} Brew Agri. All rights reserved.</p>
          <p className="mt-2">Made with care for growers.</p>
        </div>
      </div>
    </footer>
  )
}
