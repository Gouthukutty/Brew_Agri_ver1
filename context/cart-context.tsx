"use client"

import { createContext, useContext, useMemo, useState, type PropsWithChildren } from "react"

export type CartItem = {
  id: string
  name: string
  price: number
  image?: string
  qty: number
}

type CartCtx = {
  items: CartItem[]
  count: number
  total: number
  add: (item: Omit<CartItem, "qty">, qty?: number) => void
  remove: (id: string) => void
  clear: () => void
}

const Ctx = createContext<CartCtx | null>(null)

export function CartProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<CartItem[]>([])
  const add: CartCtx["add"] = (item, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((p) => p.id === item.id)
      if (idx >= 0) {
        const copy = [...prev]
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty }
        return copy
      }
      return [...prev, { ...item, qty }]
    })
  }
  const remove = (id: string) => setItems((prev) => prev.filter((p) => p.id !== id))
  const clear = () => setItems([])
  const count = useMemo(() => items.reduce((a, b) => a + b.qty, 0), [items])
  const total = useMemo(() => items.reduce((a, b) => a + b.price * b.qty, 0), [items])
  const value: CartCtx = { items, count, total, add, remove, clear }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useCart = () => {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
