import Image from "next/image"
import { SITE_CONFIG } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  width?: number
  height?: number
  // Set to true to force text mode even if image exists (optional logic)
  textOnly?: boolean 
}

export function Logo({ className, width = 120, height = 40, textOnly = false }: LogoProps) {
  const hasLogoImage = true; 

  if (hasLogoImage && !textOnly) {
    return (
      <div className={cn("flex items-center gap-3", className)}>
         <Image 
            src="/images/Logo.png" 
            alt={SITE_CONFIG.name} 
            width={width} 
            height={height}
            className="object-contain h-10 w-auto" 
            priority
         />
         <span className="font-bold text-xl tracking-tighter hidden sm:inline-block">
            {SITE_CONFIG.name}
         </span>
      </div>
    )
  }

  // Fallback / Text Logo
  return (
    <div className={cn("flex items-center gap-2 font-bold text-xl tracking-tighter", className)}>
       <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <span className="text-sm font-bold">US</span>
       </div>
       <span>{SITE_CONFIG.name}</span>
    </div>
  )
}
