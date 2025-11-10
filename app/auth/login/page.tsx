"use client"

import type React from "react"

import { PageShell } from "@/components/page-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { getFirebase } from "@/lib/firebase"
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth"
import { useToast } from "@/hooks/use-toast"
import { Mail, Lock, Loader2, LogIn, Shield } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const { auth } = getFirebase()
    if (!auth) {
      toast({
        title: "Authentication not configured",
        description:
          "Add your NEXT_PUBLIC_FIREBASE_* keys to enable login. For now, this is a demo form without backend.",
        variant: "destructive",
      })
      setLoading(false)
      return
    }
    try {
      await signInWithEmailAndPassword(auth, email, password)
      toast({ title: "Welcome back!", description: "You are now signed in." })
      router.push("/")
    } catch (err: any) {
      toast({
        title: "Login failed",
        description: err?.message ?? "Please check your credentials and try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  async function handleGoogle() {
    const { auth } = getFirebase()
    if (!auth) {
      toast({
        title: "Authentication not configured",
        description: "Connect Firebase to use Google sign-in.",
        variant: "destructive",
      })
      return
    }
    try {
      setLoading(true)
      const provider = new GoogleAuthProvider()
      await signInWithPopup(auth, provider)
      toast({ title: "Signed in with Google" })
      router.push("/")
    } catch (err: any) {
      toast({
        title: "Google sign-in failed",
        description: err?.message ?? "Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageShell>
      <section className="container mx-auto px-4 py-10 md:py-14">
        <div className="mx-auto max-w-md">
          <Card className="rounded-2xl">
            <CardHeader className="text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-[#2F6D3A]/10 grid place-items-center">
                <Shield className="h-5 w-5 text-[#2F6D3A]" />
              </div>
              <CardTitle className="mt-2 text-2xl">Login to Brew Agri</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <form className="grid gap-4" onSubmit={handleLogin}>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="pl-9"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      className="pl-9"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  className="bg-[#2F6D3A] hover:bg-[#25582f]"
                  disabled={loading || !email || !password}
                >
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LogIn className="mr-2 h-4 w-4" />}
                  {loading ? "Signing in..." : "Login"}
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-neutral-500">Or continue with</span>
                </div>
              </div>

              <Button variant="outline" onClick={handleGoogle} disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Google
              </Button>

              <p className="text-sm text-neutral-600">
                Don&apos;t have an account?{" "}
                <Link href="/auth/signup" className="text-[#2F6D3A] hover:underline">
                  Sign up
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </PageShell>
  )
}
