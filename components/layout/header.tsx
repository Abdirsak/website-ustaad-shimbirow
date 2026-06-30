"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BASE_NAV_ITEMS, type NavItem, SOCIAL_LINKS } from "@/lib/constants";
import { ModeToggle } from "@/components/mode-toggle";
import { Logo } from "@/components/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { cn } from "@/lib/utils";
import { buildApiUrl } from "@/lib/api";
import {
  buildKutubChildrenFromPayload,
  withKutubChildren,
} from "@/lib/kutub-categories";

import {
  ChevronDown,
  ChevronRight,
  Facebook,
  Youtube,
  Mail,
  Phone,
  Video,
} from "lucide-react";

const slides = [
  {
    id: 1,
    type: "main",
    logo: "/images/Logo.png",
    text: "Hoyga Diinta Iyo Dhaqanka",
    image: "/images/slide 1.jpeg",

    reverse: false,

    logoClass: "max-w-[320px]",
    imageClass: "w-[180px] h-[180px] md:w-[240px] md:h-[240px]",
  },

  {
    id: 2,
    type: "logo",
    logo: "/images/logo 21.png",
    text: "Muxaadarooyin iyo Duruus",
    image: "/images/slide 2.png",

    reverse: true,

    logoClass: "max-w-[550px] scale-110",
    imageClass: "w-[180px] h-[180px] md:w-[250px] md:h-[250px]",
  },

  {
    id: 3,
    type: "logo",
    logo: "/images/logo 22.png",
    text: "Faafinta Cilmiga Shareecada",
    image: "/images/slide 3.jpeg",

    reverse: true,

    logoClass: "max-w-[550px] scale-110",
    imageClass: "w-[180px] h-[180px] md:w-[250px] md:h-[250px]",
  },
];

export function Header() {
  const pathname = usePathname();
  const [navItems, setNavItems] = useState<NavItem[]>(BASE_NAV_ITEMS);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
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

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <header className="w-full border-b bg-background">
      <div className="w-full border-b border-border bg-slate-950/95 text-white/90">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6">
          <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
            <a
              href="mailto:shimbirow@googlemail.com"
              className="flex items-center gap-1 hover:text-primary transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-secondary" />
              <span>shimbirow@googlemail.com</span>
            </a>
            <a
              href="tel:+252615942220"
              className="flex items-center gap-1 hover:text-primary transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-secondary" />
              <span>+252 61 5942220</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
            >
              <Facebook className="h-4 w-4 text-secondary" />
            </a>
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
            >
              <Youtube className="h-4 w-4 text-secondary" />
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
            >
              <Video className="h-4 w-4 text-secondary" />
            </a>

            <div className="ml-2 flex items-center">
              <ModeToggle />
            </div>
          </div>
        </div>
      </div>

      <div className="w-full ">
        <div className="relative overflow-hidden bg-muted min-h-[320px] md:min-h-[380px] dark:bg-slate-900 p-8 mb-6">
          <div
            className="flex w-full transition-transform duration-700"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <div
                key={`${slide.logo}-${index}`}
                className="min-w-full h-[320px] md:h-[380px] flex items-center"
              >
                <div className="w-full px-8 md:px-16">
                  {slide.reverse ? (
                    <div className="grid grid-cols-12 items-center gap-6">
                      {/* IMAGE LEFT */}
                      <div className="col-span-4 flex justify-center">
                        <Image
                          src={slide.image}
                          alt={`Slide ${index + 1}`}
                          width={280}
                          height={280}
                          className="w-[180px] h-[180px] lg:w-[260px] lg:h-[260px] rounded-full object-cover border-4 border-white/20"
                        />
                      </div>

                      {/* TEXT CENTER */}
                      <div className="col-span-4 text-center">
                        <p className="uppercase tracking-[0.4em] text-muted-foreground text-sm">
                          Hoyga Diinta Iyo Dhaqanka
                        </p>

                        <h2 className="mt-4 text-foreground font-bold text-3xl lg:text-5xl leading-tight">
                          {slide.text}
                        </h2>
                      </div>

                      {/* LOGO RIGHT */}
                      <div className="col-span-4 flex justify-center">
                        <Image
                          src={slide.logo}
                          alt="Logo"
                          width={600}
                          height={250}
                          priority={index === 0}
                          className={`w-full h-auto object-contain transition-all duration-500 ${slide.logoClass}`}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-12 items-center gap-6">
                      {/* LOGO LEFT */}
                      <div className="col-span-4 flex justify-center">
                        <Image
                          src={slide.logo}
                          alt="Logo"
                          width={600}
                          height={250}
                          priority={index === 0}
                          className={`w-full h-auto object-contain transition-all duration-500 ${slide.logoClass}`}
                        />
                      </div>

                      {/* TEXT CENTER */}
                      <div className="col-span-4 text-center">
                        <p className="uppercase tracking-[0.4em] text-muted-foreground text-sm">
                          Hoyga Diinta Iyo Dhaqanka
                        </p>

                        <h2 className="mt-4 text-foreground font-bold text-3xl lg:text-5xl leading-tight">
                          {slide.text}
                        </h2>
                      </div>

                      {/* IMAGE RIGHT */}
                      <div className="col-span-4 flex justify-center">
                        <Image
                          src={slide.image}
                          alt={`Slide ${index + 1}`}
                          width={280}
                          height={280}
                          className="w-[180px] h-[180px] lg:w-[260px] lg:h-[260px] rounded-full object-cover border-4 border-border/20 dark:border-white/20"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveSlide(index)}
                className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "bg-foreground w-8"
                    : "bg-muted-foreground"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center">
          <div />

          <nav className="hidden md:flex items-center gap-8 py-3 px-4">
            {navItems.map((item) => (
              <div key={item.label} className="relative group py-4">
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary",
                    pathname === item.href ||
                      pathname.startsWith(item.href + "/")
                      ? "text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                  )}
                </Link>

                {item.children && (
                  <div className="absolute top-full left-0 hidden group-hover:block min-w-[240px] bg-background border rounded-lg shadow-xl py-2 z-[60] animate-in fade-in slide-in-from-top-2">
                    {item.children.map((child) => (
                      <div key={child.label} className="relative group/sub">
                        <Link
                          href={child.href}
                          className="flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-muted hover:text-primary mx-2 rounded-md"
                        >
                          {child.label}
                          {child.children && (
                            <ChevronRight className="h-4 w-4 opacity-50" />
                          )}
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

          <div className="flex justify-end items-center gap-6 pr-6">
            <ModeToggle />
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
