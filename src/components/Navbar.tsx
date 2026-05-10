"use client"

import Link from "next/link"
import { useAuth, UserButton, SignInButton } from "@clerk/nextjs"

import { Button } from "@/components/ui/button"
import { Laptop } from "lucide-react"

export default function Navbar() {
  const { isSignedIn, isLoaded } = useAuth();

  return (

    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Laptop className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-outfit">AIBuilder</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
            <Link href="/pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</Link>
            {isSignedIn && (
              <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">Dashboard</Link>
            )}

          </div>
          <div className="flex items-center gap-4">
            {!isLoaded ? null : !isSignedIn ? (
              <>
                <SignInButton mode="modal">
                  <Button variant="outline" size="sm">Login</Button>
                </SignInButton>
                <Link href="/sign-up">
                  <Button size="sm">Get Started</Button>
                </Link>
              </>
            ) : (
              <UserButton />

            )}

          </div>
        </div>
      </div>
    </nav>
  )
}
