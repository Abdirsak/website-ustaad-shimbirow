"use client"

import { useState } from "react"
import { Mic } from "lucide-react"
import { LectureCard } from "@/components/lecture-card"
import { LECTURES_DATA } from "@/lib/lectures-data"
import { cn } from "@/lib/utils"

export default function MuxaadaroPage() {
  const [activeTab, setActiveTab] = useState<"qudbad" | "muxaadaro">("qudbad")

  const filteredLectures = LECTURES_DATA.filter(
    (lecture) => lecture.category === activeTab
  )

  return (
    <div className="min-h-screen bg-background text-foreground pt-12 pb-20 transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-600 dark:text-orange-500 tracking-wide text-[10px] font-bold uppercase">
            <Mic className="h-3 w-3 fill-orange-500/20" />
            <span>Muxaadarooyinka</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-serif text-primary uppercase">
            Muxaadarooyinka & <span className="text-primary/90">Qudbadaha</span>
          </h1>
          
          <p className="max-w-2xl text-muted-foreground text-sm md:text-base font-medium leading-relaxed">
            Dhageyso muxaadarooyinka iyo qudbadaha jimcaha ee ay jeediyay Sheekh Dr. Cabdifataax.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 bg-card border border-border rounded-full shadow-lg">
            <button
              onClick={() => setActiveTab("qudbad")}
              className={cn(
                "px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 transform",
                activeTab === "qudbad"
                  ? "bg-orange-500 text-white dark:text-black shadow-lg scale-105"
                  : "bg-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              Qudbadaha Jimcaha
            </button>
            <button
              onClick={() => setActiveTab("muxaadaro")}
              className={cn(
                "px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 transform",
                activeTab === "muxaadaro"
                  ? "bg-orange-500 text-white dark:text-black shadow-lg scale-105"
                  : "bg-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              Muxaadarooyinka
            </button>
          </div>
        </div>

        {/* List */}
        <div className="max-w-6xl mx-auto space-y-4">
          {filteredLectures.map((lecture) => (
            <LectureCard
              key={lecture.id}
              title={lecture.title}
              description={lecture.description}
              date={lecture.date}
              duration={lecture.duration}
              videoUrl={lecture.videoUrl}
              audioUrl={lecture.audioUrl}
              pdfUrl={lecture.pdfUrl}
              downloadUrl={lecture.downloadUrl}
            />
          ))}

          {filteredLectures.length === 0 && (
            <div className="py-24 text-center">
              <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 border border-border">
                <Mic className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-sm font-medium">Ma jiraan wax muxaadarooyin ah oo hadda la heli karo.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
