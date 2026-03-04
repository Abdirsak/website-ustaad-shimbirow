"use client"

import { HelpCircle } from "lucide-react"
import { FATWOOYIN_DATA } from "@/lib/fatwa-data"
import { FatwaItem } from "@/components/fatwa-item"
import { FatwaForm } from "@/components/fatwa-form"
import { cn } from "@/lib/utils"

export default function FatwooyinPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-12 pb-20 transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-600 dark:text-orange-500 tracking-wide text-[10px] font-bold uppercase">
            <HelpCircle className="h-3 w-3 fill-orange-500/20" />
            <span>Su&apos;aalo & Jawaabo</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-serif text-primary uppercase">
            Su&apos;aalo iyo <span className="text-primary/90">Jawaabo Diini ah</span>
          </h1>
          
          <p className="max-w-2xl text-muted-foreground text-sm md:text-base font-medium leading-relaxed">
            Akhriso su&apos;aalaha inta badan la weydiiyo iyo jawaabahoodii. Sidoo kale waxaad noo soo diri kartaa su&apos;aashaada.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto">
          {/* Questions List */}
          <div className="lg:col-span-8 space-y-4">
            {FATWOOYIN_DATA.map((fatwa) => (
              <FatwaItem
                key={fatwa.id}
                question={fatwa.question}
                answer={fatwa.answer}
                videoUrl={fatwa.videoUrl}
              />
            ))}
          </div>

          {/* Form Sidebar */}
          <div className="lg:col-span-4">
            <FatwaForm />
          </div>
        </div>
      </div>
    </div>
  )
}
