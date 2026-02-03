import Link from "next/link"
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants"
import { Logo } from "@/components/logo"
import { Facebook, Youtube, Instagram, Twitter, Video, Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full border-t bg-muted/30">
      <div className="container py-12 md:py-16 px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Website kaan waxaad ka heleysaa cashiro diini ah oo isugu jira Fiqhi, Tafsiir, Axaadiis, Muxaadarooyin oo uu bixinaayo Sh. Dr. Abdifatah Hassan Shimbirow
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <div className="flex flex-col gap-2">
               <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link>
               <Link href="/careers" className="text-sm text-muted-foreground hover:text-primary transition-colors">Careers</Link>
               <Link href="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">Blog</Link>
               <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link>
            </div>
          </div>

          {/* Social Media (Formerly Services) */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-foreground">Social Media</h3>
            <div className="flex flex-col gap-2">
               <Link href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group">
                  <Facebook className="h-4 w-4 text-secondary group-hover:text-primary transition-colors" />
                  <span>Facebook</span>
               </Link>
               <Link href={SOCIAL_LINKS.x} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group">
                  <Twitter className="h-4 w-4 text-secondary group-hover:text-primary transition-colors" />
                  <span>X (Twitter)</span>
               </Link>
               <Link href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group">
                  <Youtube className="h-4 w-4 text-secondary group-hover:text-primary transition-colors" />
                  <span>YouTube</span>
               </Link>
               <Link href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group">
                  <Video className="h-4 w-4 text-secondary group-hover:text-primary transition-colors" />
                  <span>TikTok</span>
               </Link>
            </div>
          </div>

          {/* Contact Section */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-foreground">Nagala soo xiriir</h3>
            <div className="flex flex-col gap-3 pt-1">
               <a href="mailto:shimbirow@googlemail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="h-4 w-4 text-secondary" />
                  <span>shimbirow@googlemail.com</span>
               </a>
               <a href="tel:+252615942220" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Phone className="h-4 w-4 text-secondary" />
                  <span>+252 61 5942220</span>
               </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
