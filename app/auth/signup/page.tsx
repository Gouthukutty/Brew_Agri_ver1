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
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"
import { useToast } from "@/hooks/use-toast"
import { UserPlus, Mail, Lock, Loader2, User } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"

export default function SignupPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [agree, setAgree] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!agree) {
      toast({ title: "Please agree to the terms to continue.", variant: "destructive" })
      return
    }
    setLoading(true)
    const { auth } = getFirebase()
    if (!auth) {
      toast({
        title: "Authentication not configured",
        description:
          "Add your NEXT_PUBLIC_FIREBASE_* keys to enable signup. For now, this is a demo form without backend.",
        variant: "destructive",
      })
      setLoading(false)
      return
    }
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      if (cred?.user && name) {
        await updateProfile(cred.user, { displayName: name })
      }
      toast({ title: "Account created", description: "You can now access Brew Agri features." })
      router.push("/")
    } catch (err: any) {
      toast({
        title: "Signup failed",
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
                <UserPlus className="h-5 w-5 text-[#2F6D3A]" />
              </div>
              <CardTitle className="mt-2 text-2xl">Create your account</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <form className="grid gap-4" onSubmit={handleSignup}>
                <div className="grid gap-2">
                  <Label htmlFor="name">Full name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                    <Input
                      id="name"
                      placeholder="Jane Grower"
                      className="pl-9"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>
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
                      placeholder="Minimum 6 characters"
                      className="pl-9"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Checkbox id="terms" checked={agree} onCheckedChange={(v) => setAgree(Boolean(v))} />
                  <Label htmlFor="terms" className="text-sm text-neutral-700">
                    I agree to the{" "}
                    <a className="text-[#2F6D3A] hover:underline" href="#" onClick={(e) => e.preventDefault()}>
                      Terms
                    </a>{" "}
                    and{" "}
                    <a className="text-[#2F6D3A] hover:underline" href="#" onClick={(e) => e.preventDefault()}>
                      Privacy Policy
                    </a>
                    .
                  </Label>
                </div>

                <Button
                  type="submit"
                  className="bg-[#2F6D3A] hover:bg-[#25582f]"
                  disabled={loading || !email || !password || !name || !agree}
                >
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserPlus className="mr-2 h-4 w-4" />}
                  {loading ? "Creating..." : "Create account"}
                </Button>
              </form>

              <p className="text-sm text-neutral-600">
                Already have an account?{" "}
                <Link href="/auth/login" className="text-[#2F6D3A] hover:underline">
                  Log in
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </PageShell>
  )
}
