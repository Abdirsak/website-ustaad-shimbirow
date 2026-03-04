"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { SITE_CONFIG, NavItem } from "@/lib/constants"
import { ModeToggle } from "@/components/mode-toggle"
import { Logo } from "@/components/logo"
import { MobileNav } from "@/components/layout/mobile-nav"
import { cn } from "@/lib/utils"

import { ChevronDown, ChevronRight } from "lucide-react"

export function Header() {
  const pathname = usePathname()
  const navItems = SITE_CONFIG.navItems as NavItem[]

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
            {navItems.filter(item => item.label !== "Contact").map((item) => (
              <div key={item.label} className="relative group py-4">
                <Link
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-1 text-sm font-semibold transition-all hover:text-orange-500",
                    pathname === item.href || pathname.startsWith(item.href + "/")
                      ? "text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />}
                  
                  {/* Active Underline */}
                  {(pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/"))) && (
                    <div className="absolute -bottom-[21px] left-0 right-0 h-[3px] bg-orange-500 rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                  )}
                </Link>

                {/* Dropdown remains same... */}
                {item.children && (
                  <div className="absolute top-full left-0 hidden group-hover:block min-w-[240px] bg-background border rounded-lg shadow-xl py-2 z-[60] animate-in fade-in slide-in-from-top-2">
                    {item.children.map((child) => (
                      <div key={child.label} className="relative group/sub">
                        <Link
                          href={child.href}
                          className="flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-muted hover:text-primary mx-2 rounded-md"
                        >
                          {child.label}
                          {child.children && <ChevronRight className="h-4 w-4 opacity-50" />}
                        </Link>

                        {child.children && (
                          <div className="absolute right-[calc(100%-8px)] top-0 pt-0 pr-4 hidden group-hover/sub:block z-[70]">
                            <div className="min-w-[220px] bg-background border rounded-lg shadow-xl py-2 shadow-2xl animate-in fade-in slide-in-from-right-2">
                              {child.children.map((grandChild) => (
                                <Link
                                  key={grandChild.label}
                                  href={grandChild.href}
                                  className="block px-4 py-2 text-sm transition-colors hover:bg-muted hover:text-primary text-right"
                                >
                                  {grandChild.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {/* Contact Link (styled like main nav) */}
            <div className="relative group py-4 hidden md:block">
              <Link 
                href="/contact"
                className={cn(
                  "relative flex items-center gap-1 text-sm font-semibold transition-all hover:text-orange-500",
                  pathname === "/contact"
                    ? "text-foreground"
                    : "text-muted-foreground"
                )}
              >
                Contact
                {pathname === "/contact" && (
                  <div className="absolute -bottom-[21px] left-0 right-0 h-[3px] bg-orange-500 rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                )}
              </Link>
            </div>
            <ModeToggle />
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  )
}
