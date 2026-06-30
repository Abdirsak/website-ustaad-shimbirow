"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { BASE_NAV_ITEMS, type NavItem } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { buildApiUrl } from "@/lib/api";
import {
  buildKutubChildrenFromPayload,
  withKutubChildren,
} from "@/lib/kutub-categories";

export function MobileNav() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [expandedItems, setExpandedItems] = React.useState<string[]>([]);
  const [navItems, setNavItems] = React.useState<NavItem[]>(BASE_NAV_ITEMS);

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label) ? prev.filter((i) => i !== label) : [...prev, label],
    );
  };

  // Prevent scrolling when menu is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  React.useEffect(() => {
    let mounted = true;

    const loadKutubCategories = async () => {
      try {
        const response = await fetch(buildApiUrl("/category"), {
          cache: "no-store",
        });
        if (!response.ok) {
          if (!mounted) return;
          setNavItems(withKutubChildren(BASE_NAV_ITEMS, []));
          return;
        }
        const payload = await response.json();
        const kutubChildren = buildKutubChildrenFromPayload(payload);
        if (!mounted) return;
        setNavItems(withKutubChildren(BASE_NAV_ITEMS, kutubChildren));
      } catch {
        if (!mounted) return;
        setNavItems(withKutubChildren(BASE_NAV_ITEMS, []));
      }
    };

    void loadKutubCategories();
    return () => {
      mounted = false;
    };
  }, []);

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
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-[100] w-3/4 max-w-sm bg-background border-l shadow-xl transition-transform duration-300 ease-in-out p-6 overflow-y-auto",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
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

        <nav className="flex flex-col space-y-1">
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-muted py-2">
              <div className="flex items-center justify-between">
                <Link
                  href={item.href}
                  onClick={() => !item.children && setIsOpen(false)}
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors flex-1"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    onClick={() => toggleExpand(item.label)}
                    className="p-2 hover:bg-muted rounded-md"
                  >
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 transition-transform",
                        expandedItems.includes(item.label) && "rotate-180",
                      )}
                    />
                  </button>
                )}
              </div>

              {item.children && expandedItems.includes(item.label) && (
                <div className="pl-4 mt-2 space-y-2 animate-in slide-in-from-top-1 px-4">
                  {item.children.map((child) => (
                    <div key={child.label}>
                      <div className="flex items-center justify-between py-1">
                        <Link
                          href={child.href}
                          onClick={() => !child.children && setIsOpen(false)}
                          className="text-base text-muted-foreground hover:text-primary transition-colors flex-1"
                        >
                          {child.label}
                        </Link>
                        {child.children && (
                          <button onClick={() => toggleExpand(child.label)}>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 transition-transform",
                                expandedItems.includes(child.label) &&
                                  "rotate-180",
                              )}
                            />
                          </button>
                        )}
                      </div>

                      {child.children &&
                        expandedItems.includes(child.label) && (
                          <div className="pl-4 mt-1 flex flex-col gap-2 border-l-2 border-muted">
                            {child.children.map((grandChild) => (
                              <Link
                                key={grandChild.label}
                                href={grandChild.href}
                                onClick={() => setIsOpen(false)}
                                className="text-sm text-muted-foreground/80 hover:text-primary py-1 px-2"
                              >
                                {grandChild.label}
                              </Link>
                            ))}
                          </div>
                        )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
