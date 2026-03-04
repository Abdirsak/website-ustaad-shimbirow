import Link from "next/link"
import { Home, AlertCircle } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 transition-colors duration-300">
      <div className="relative mb-8">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-orange-500/20 blur-[100px] rounded-full" />
        
        <div className="relative flex flex-col items-center">
          <div className="h-24 w-24 rounded-3xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-6">
            <AlertCircle className="h-12 w-12 text-orange-500" />
          </div>
          <h1 className="text-8xl md:text-9xl font-black text-foreground/10 absolute -top-12 tracking-tighter select-none">
            404
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center relative z-10">
            Boggan lama helin
          </h2>
        </div>
      </div>

      <p className="max-w-md text-center text-muted-foreground text-base md:text-lg mb-10 leading-relaxed font-medium">
        Waan ka xunnahay, boga aad raadinayso ma jiro ama waa laga raray meeshii uu joogay.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link 
          href="/"
          className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white dark:text-black font-black px-8 py-4 rounded-2xl transition-all transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-orange-500/20 uppercase tracking-widest text-sm"
        >
          <Home className="h-5 w-5" />
          Ku noqo hoyga
        </Link>
        <Link 
          href="/contact"
          className="inline-flex items-center justify-center gap-2 bg-background border border-border hover:bg-muted text-foreground font-bold px-8 py-4 rounded-2xl transition-all uppercase tracking-widest text-sm"
        >
          Nala soo xiriir
        </Link>
      </div>
    </div>
  )
}
