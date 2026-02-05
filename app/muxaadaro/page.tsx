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
    <div className="min-h-screen bg-[#020617] text-white pt-16 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-5 mb-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900 border border-orange-500/30 text-orange-500 tracking-wide text-xs font-semibold uppercase">
            <Mic className="h-3.5 w-3.5 fill-orange-500" />
            <span>Muxaadarooyinka</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-serif text-white">
            Muxaadarooyinka & <span className="text-white/90">Qudbadaha</span>
          </h1>
          
          <p className="max-w-2xl text-slate-400 text-base md:text-lg font-medium leading-relaxed">
            Dhageyso muxaadarooyinka iyo qudbadaha jimcaha ee ay jeediyay Sheekh Dr. Cabdifataax.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 bg-[#0B1120] border border-slate-800/60 rounded-full shadow-2xl">
            <button
              onClick={() => setActiveTab("qudbad")}
              className={cn(
                "px-10 py-3 rounded-full text-sm font-bold transition-all duration-300 transform",
                activeTab === "qudbad"
                  ? "bg-orange-500 text-black shadow-[0_0_20px_rgba(249,115,22,0.4)] scale-105"
                  : "bg-transparent text-slate-400 hover:text-white"
              )}
            >
              Qudbadaha Jimcaha
            </button>
            <button
              onClick={() => setActiveTab("muxaadaro")}
              className={cn(
                "px-10 py-3 rounded-full text-sm font-bold transition-all duration-300 transform",
                activeTab === "muxaadaro"
                  ? "bg-orange-500 text-black shadow-[0_0_20px_rgba(249,115,22,0.4)] scale-105"
                  : "bg-transparent text-slate-400 hover:text-white"
              )}
            >
              Muxaadarooyinka
            </button>
          </div>
        </div>

        {/* List */}
        <div className="max-w-6xl mx-auto space-y-6">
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
            <div className="py-32 text-center">
              <div className="h-20 w-20 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-800">
                <Mic className="h-8 w-8 text-slate-700" />
              </div>
              <p className="text-slate-500 text-lg">Ma jiraan wax muxaadarooyin ah oo hadda la heli karo.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
