"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { SITE_CONFIG } from "@/lib/constants"
import { ModeToggle } from "@/components/mode-toggle"
import { Logo } from "@/components/logo"
import { MobileNav } from "@/components/layout/mobile-nav"
import { cn } from "@/lib/utils"

export function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center">
          <Logo />
        </Link>
        
        {/* Right Side: Nav + Actions */}
        <div className="flex items-center gap-6">
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {SITE_CONFIG.navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1 text-sm font-medium transition-colors hover:text-primary",
                    isActive 
                      ? "text-foreground after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-secondary after:content-['']" 
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-4">
            <ModeToggle />
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  )
}
