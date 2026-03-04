export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const SITE_CONFIG = {
  name: "Abdifatah Shimbirow",
  description: "Building the future with excellence.",
  navItems: [
    { label: "Home", href: "/" },
    { 
      label: "Kitaabo", 
      href: "/kutub",
      children: [
        { label: "Fiqhi", href: "/kutub/fiqhi" },
        { label: "Siiro", href: "/kutub/siiro" },
        { label: "Axaadiith", href: "/kutub/axaadiith" },
        { label: "Caqiido", href: "/kutub/caqiido" },
      ]
    },
    { label: "Muxaadaro", href: "/muxaadaro" },
    { label: "Su'aalo & Jawaabo", href: "/fatwooyin" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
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
