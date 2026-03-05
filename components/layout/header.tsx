"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { BASE_NAV_ITEMS, type NavItem } from "@/lib/constants"
import { ModeToggle } from "@/components/mode-toggle"
import { Logo } from "@/components/logo"
import { MobileNav } from "@/components/layout/mobile-nav"
import { cn } from "@/lib/utils"
import { buildKutubChildrenFromPayload, withKutubChildren } from "@/lib/kutub-categories"

import { ChevronDown, ChevronRight } from "lucide-react"

export function Header() {
  const pathname = usePathname()
  const [navItems, setNavItems] = useState<NavItem[]>(BASE_NAV_ITEMS)

  useEffect(() => {
    let mounted = true

    const loadKutubCategories = async () => {
      try {
        const response = await fetch("/api/category", { cache: "no-store" })
        if (!response.ok) {
          if (!mounted) return
          setNavItems(withKutubChildren(BASE_NAV_ITEMS, []))
          return
        }
        const payload = await response.json()
        const kutubChildren = buildKutubChildrenFromPayload(payload)
        if (!mounted) return
        setNavItems(withKutubChildren(BASE_NAV_ITEMS, kutubChildren))
      } catch {
        if (!mounted) return
        setNavItems(withKutubChildren(BASE_NAV_ITEMS, []))
      }
    }

    void loadKutubCategories()
    return () => {
      mounted = false
    }
  }, [])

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
            {navItems.map((item) => (
              <div key={item.label} className="relative group py-4">
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary",
                    pathname === item.href || pathname.startsWith(item.href + "/")
                      ? "text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />}
                </Link>

                {/* Second Level Dropdown */}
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

                        {/* Third Level Dropdown (Flyout) */}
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
            <ModeToggle />
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  )
}
