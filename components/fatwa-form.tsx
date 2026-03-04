"use client"

import { Send } from "lucide-react"

export function FatwaForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    alert("Su'aashaada waa la diray, mahadsanid!")
  }

  return (
    <div className="bg-card border border-border rounded-3xl p-6 md:p-8 sticky top-24 shadow-sm">
      <h3 className="text-xl font-bold text-foreground mb-1.5 font-serif uppercase tracking-wider">Soo Dir Su&apos;aashaada</h3>
      <p className="text-muted-foreground text-xs mb-6 leading-relaxed font-medium">
        Haddii aad qabto su&apos;aal diini ah, noo soo dir halkan oo waxaan kugu jawaabi doonaa.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest pl-1">
            Magacaaga (Ikhtiyaari)
          </label>
          <input
            id="name"
            type="text"
            placeholder="Magacaaga"
            className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-orange-500/30 transition-all font-medium text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="question" className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest pl-1">
            Su&apos;aashaada *
          </label>
          <textarea
            id="question"
            required
            rows={5}
            placeholder="Qor su'aashaada halkan..."
            className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-orange-500/30 transition-all resize-none font-medium text-sm"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white dark:text-black font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-lg uppercase tracking-widest text-sm mt-2"
        >
          <Send className="h-5 w-5" />
          <span>Dir Su&apos;aasha</span>
        </button>
      </form>
    </div>
  )
}
