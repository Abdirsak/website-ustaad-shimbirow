"use client"

import { Mail, Phone, MapPin, Send, Youtube, Facebook, Video, Twitter } from "lucide-react"
import { SOCIAL_LINKS } from "@/lib/constants"
import { cn } from "@/lib/utils"

const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "shimbirow@gmail.com",
    href: "mailto:shimbirow@gmail.com"
  },
  {
    icon: Phone,
    label: "Mobile",
    value: "+252 61 5942220",
    href: "tel:+252615942220"
  },
  {
    icon: MapPin,
    label: "Masjidka",
    value: "Masjidka Dhayba, Muqdisho",
    href: "#"
  }
]

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Fariintaada waa la diray, mahadsanid!")
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-12 pb-20 transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-600 dark:text-orange-500 tracking-wide text-[10px] font-bold uppercase">
            <Mail className="h-3 w-3 fill-orange-500/20" />
            <span>La Xiriir</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-serif text-primary uppercase">
            Sida ula xiriiri karto Sheekha
          </h1>
          
          <p className="max-w-2xl text-muted-foreground text-sm md:text-base font-medium leading-relaxed">
            Waxaad nala soo xiriiri kartaa emailka, telefoonka, ama baraha bulshada.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto items-start">
          
          {/* Left Column: Contact Info & Socials */}
          <div className="space-y-6">
            
            {/* Info Cards */}
            <div className="space-y-3">
              {CONTACT_INFO.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-center p-5 bg-card border border-border rounded-2xl gap-4 hover:border-orange-500/40 transition-all group lg:min-h-[90px] shadow-sm"
                >
                  <div className="h-11 w-11 rounded-full bg-orange-500 flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                    <info.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none">{info.label}</p>
                    <p className="text-base font-bold text-foreground group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors uppercase truncate">
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Media Section */}
            <div className="bg-card border border-border rounded-3xl p-6 space-y-5 shadow-sm">
              <h3 className="text-lg font-bold text-foreground font-serif uppercase tracking-widest">Baraha Bulshada</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <SocialButton 
                  icon={TiKTokIcon} 
                  label="TikTok" 
                  href={SOCIAL_LINKS.tiktok} 
                />
                <SocialButton 
                  icon={Youtube} 
                  label="YouTube" 
                  href={SOCIAL_LINKS.youtube} 
                />
                <SocialButton 
                  icon={Facebook} 
                  label="Facebook" 
                  href={SOCIAL_LINKS.facebook} 
                />
                <SocialButton 
                  icon={XIcon} 
                  label="X (Twitter)" 
                  href={SOCIAL_LINKS.x} 
                />
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="w-full">
            <div className="bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm">
              <h3 className="text-xl font-bold text-foreground mb-6 font-serif uppercase tracking-wider text-center lg:text-left">Noo Soo Dir Fariin</h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest pl-1">Magacaaga</label>
                    <input
                      type="text"
                      placeholder="Magacaaga"
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-orange-500/30 transition-all font-medium text-sm"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest pl-1">Emailkaaga</label>
                    <input
                      type="email"
                      placeholder="email@example.com"
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-orange-500/30 transition-all font-medium text-sm"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest pl-1">Mawduuca</label>
                  <input
                    type="text"
                    placeholder="Mawduuca fariinta"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-orange-500/30 transition-all font-medium text-sm"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest pl-1">Fariintaada</label>
                  <textarea
                    rows={5}
                    placeholder="Qor fariintaada halkan..."
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-orange-500/30 transition-all resize-none font-medium text-sm"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white dark:text-black font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-lg uppercase tracking-widest text-sm mt-2"
                >
                  <Send className="h-5 w-5" />
                  <span>Dir Fariinta</span>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

function SocialButton({ icon: Icon, label, href }: { icon: any, label: string, href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-4 py-3 bg-[#020617] border border-slate-800 rounded-xl hover:border-orange-500/50 hover:bg-slate-900 transition-all group"
    >
      <Icon className="h-5 w-5 text-slate-400 group-hover:text-orange-500 group-hover:scale-110 transition-all" />
      <span className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors uppercase">{label}</span>
    </a>
  )
}

function TiKTokIcon(props: any) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      {...props}
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.01.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.03 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.31-.75.42-1.24 1.25-1.33 2.1-.1.7.1 1.48.57 2.01.52.58 1.3.92 2.1.92.21.01.43-.01.64-.04.83-.14 1.55-.72 1.83-1.51.13-.3.17-.63.16-.96-.01-3.39.01-6.79-.01-10.18z" />
    </svg>
  )
}

function XIcon(props: any) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      {...props}
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.294 19.5h2.038L5.777 3.208H3.59l14.017 17.445z" />
    </svg>
  )
}
