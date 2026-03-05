export type NavItem = {
  label: string
  href: string
  children?: NavItem[]
}

export const BASE_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Muxaadaro", href: "/muxaadaro" },
  { label: "Fatwoyinka", href: "/fatwas" },
  {
    label: "Kutub",
    href: "/kutub",
    children: [
      { label: "Fiqhi", href: "/kutub/fiqhi" },
      { label: "Siiro", href: "/kutub/siiro" },
      { label: "Axaadiith", href: "/kutub/axaadiith" },
      { label: "Caqiido", href: "/kutub/caqiido" },
    ],
  },
  { label: "Contact", href: "/contact" },
]

export const SITE_CONFIG = {
  name: "Abdifatah Shimbirow",
  description: "Building the future with excellence.",
  navItems: BASE_NAV_ITEMS,
  colors: {
    primary: "#0f172a", // Navy (slate-900)
    secondary: "#f97316", // Orange (orange-500)
  }
};

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/cfxsw",
  x: "https://x.com/Shimbirow1978",
  youtube: "https://www.youtube.com/@cfataaxshimbirow8674",
  tiktok: "https://www.tiktok.com/@sh.dr.shimbirow",
};
