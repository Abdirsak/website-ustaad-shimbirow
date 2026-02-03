"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/logo"

export function MobileNav() {
  const [isOpen, setIsOpen] = React.useState(false)

  // Prevent scrolling when menu is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-primary hover:bg-muted rounded-md"
        aria-label="Open menu"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 right-0 z-50 w-3/4 max-w-sm bg-background border-l shadow-xl transition-transform duration-300 ease-in-out p-6",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex items-center justify-between mb-8">
            <Logo />
            <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-primary hover:bg-muted rounded-md"
                aria-label="Close menu"
            >
                <X className="h-6 w-6" />
            </button>
        </div>

        <nav className="flex flex-col space-y-4">
          {SITE_CONFIG.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-foreground hover:text-primary transition-colors py-2 border-b border-muted"
            >
              {item.label}
            </Link>
          ))}
          <Link
             href="/contact"
             onClick={() => setIsOpen(false)}
             className="mt-4 inline-flex h-10 items-center justify-center rounded-md bg-secondary px-4 text-sm font-medium text-secondary-foreground shadow hover:bg-secondary/90"
          >
             Contact Us
          </Link>
        </nav>
      </div>
    </div>
  )
}
