"use client"

import * as React from "react"
import Link from "next/link"
import { Book, ChevronLeft, ChevronRight, FileText, Video, Mic } from "lucide-react"
import { cn } from "@/lib/utils"

// Mock Data
const BOOKS = [
  {
    id: 1,
    title: "Tafsiirka Quraanka Kariimka",
    description: "Dhageyso oo daawo tafsiirka Quraanka oo dhameystiran, oo uu sharxayo Sheekh Cabdifataax.",
    icon: Book,
    color: "text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400"
  },
  {
    id: 2,
    title: "Riyaadul Saalixiin",
    description: "Kitaabka Riyaadul Saalixiin oo ka hadlayo axaadiista nabiga (SCW) iyo akhlaaqda wanaagsan.",
    icon: Book,
    color: "text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400"
  },
  {
    id: 3,
    title: "Fiqhiga Islaamka",
    description: "Baro axkaamta fiqhiga ee la xiriirta cibaadada, macaamilada, iyo nolol maalmeedkaaga.",
    icon: FileText,
    color: "text-purple-600 bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400"
  },
  {
    id: 4,
    title: "Siirada Nabiga (SCW)",
    description: "Baro taariikhda iyo noloshii Nabigeena Muxamed (SCW) laga soo bilaabo dhalashadii ilaa geeridii.",
    icon: Mic,
    color: "text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400"
  },
  {
    id: 5,
    title: "Caqiidada Islaamka",
    description: "Faham toosan oo ku saabsan tiirarka iimaanka iyo caqiidada saxda ah ee Ahlu Sunna wal Jamaaca.",
    icon: Video,
    color: "text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400"
  },
  {
    id: 6,
    title: "Bulughul Maraam",
    description: "Sharaxa axaadiista axkaamta, oo aad ka baraneyso daliilada xukunada shareecada.",
    icon: Book,
    color: "text-teal-600 bg-teal-100 dark:bg-teal-900/30 dark:text-teal-400"
  },
  {
    id: 7,
    title: "Naxwaha Carabiga",
    description: "Bilaaw ilaa heer sare barashada qawaaniinta luqada carabiga si aad u fahanto diinta.",
    icon: FileText,
    color: "text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400"
  },
  {
    id: 8,
    title: "Kitaabka Towxiidka",
    description: "Barashada midnimada Alle iyo ka dheer of shirkiga noocyadiisa kala duwan.",
    icon: Book,
    color: "text-pink-600 bg-pink-100 dark:bg-pink-900/30 dark:text-pink-400"
  }
]

const ITEMS_PER_PAGE = 6

export function BooksSection() {
  const [currentPage, setCurrentPage] = React.useState(1)

  const totalPages = Math.ceil(BOOKS.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const selectedBooks = BOOKS.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(p => p + 1)
  }

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(p => p - 1)
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-primary font-pacifico">
            Kutubta Cilmiga Diinta
          </h2>
          <p className="text-lg text-muted-foreground">
            Akhriso kutub badan oo diinta Islaamka ah oo ay sharxay Sheekh Dr. Cabdifataax. 
            Kitaab waliba wuxuu leeyahay cod, muuqaal, iyo PDF.
          </p>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {selectedBooks.map((book) => (
            <div 
              key={book.id} 
              className="bg-background rounded-xl p-6 shadow-sm border hover:shadow-md transition-all flex flex-col items-start group h-full relative"
            >
              {/* Icon */}
              <div className={cn("p-3 rounded-lg w-fit", book.color)}>
                <book.icon className="h-6 w-6" />
              </div>
              
              {/* Content */}
              <div className="mt-4 flex flex-col flex-1 w-full">
                <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors mb-2 text-left">
                  {book.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4 text-left">
                  {book.description}
                </p>
                
                {/* Button pushed to bottom right */}
                <div className="mt-auto flex justify-end w-full">
                  <Link 
                    href={`/books/${book.id}`}
                    className="text-sm font-semibold text-secondary hover:text-secondary/80 inline-flex items-center px-3 py-1 rounded-md bg-secondary/10 hover:bg-secondary/20 transition-colors"
                  >
                    Hel Faahfaahin
                    <ChevronRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center items-center gap-4">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className="p-2 rounded-full border bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-sm font-medium text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className="p-2 rounded-full border bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            >
               <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
