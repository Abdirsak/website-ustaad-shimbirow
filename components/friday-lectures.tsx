"use client"

import Link from "next/link"
import { ArrowRight, Mic, Calendar } from "lucide-react"

const RECENT_LECTURES = [
  {
    id: 1,
    title: "Muhiimadda Salaadda",
    date: "Jimce, Jan 17, 2025",
    duration: "45 daqiiqo"
  },
  {
    id: 2,
    title: "Tawbada iyo Isdhaafinta",
    date: "Jimce, Jan 10, 2025",
    duration: "38 daqiiqo"
  },
  {
    id: 3,
    title: "Xidhiidhka Qoyska Muslimka",
    date: "Jimce, Jan 3, 2025",
    duration: "42 daqiiqo"
  }
]

export function FridayLecturesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Content */}
          <div className="flex flex-col space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-primary font-pacifico">
              Qudbadaha Jimcaha
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Dhageyso qudbadaha jimce ee ay jeediyay Sheekh Dr. Cabdifataax. 
              Qudbada waliba waxay ku jirtaa cod, muuqaal, iyo PDF.
            </p>
            
            <div className="pt-2">
                <Link
                href="/lectures/friday"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-secondary px-8 text-base font-medium text-secondary-foreground shadow-lg transition-transform hover:scale-105 hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                Dhageyso Qudbadaha
                <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </div>
          </div>

          {/* Right Column: List of Lectures */}
          <div className="flex flex-col space-y-4 w-full">
            {RECENT_LECTURES.map((lecture) => (
              <div 
                key={lecture.id}
                className="flex items-center p-4 bg-background rounded-xl border shadow-sm hover:shadow-md transition-all group"
              >
                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center shrink-0 mr-4 group-hover:bg-secondary/90 transition-colors">
                  <Mic className="h-6 w-6 text-white" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg text-foreground truncate group-hover:text-primary transition-colors">
                    {lecture.title}
                  </h3>
                  <div className="flex items-center text-sm text-muted-foreground mt-1 space-x-3">
                    <span className="flex items-center">
                        <Calendar className="mr-1 h-3 w-3" />
                        {lecture.date}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/30"></span>
                    <span>{lecture.duration}</span>
                  </div>
                </div>

                <div className="ml-2">
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-secondary transition-colors" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
