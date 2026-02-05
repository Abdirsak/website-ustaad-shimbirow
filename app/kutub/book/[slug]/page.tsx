"use client"

import { useState, use } from "react"
import { KUTUB_DATA } from "@/lib/data"
import { 
  Book as BookIcon, 
  Headphones, 
  Play, 
  Download, 
  ChevronRight, 
  X,
  Volume2
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

export default function BookDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const book = KUTUB_DATA.find(b => b.slug === slug)
  const [activeAudio, setActiveAudio] = useState<string | null>(null)
  const [activeVideo, setActiveVideo] = useState<string | null>(null)

  if (!book) {
    return <div className="p-20 text-center">Kitaabkan Lama Helin.</div>
  }

  const audioCount = book.lessons.filter(l => l.audioUrl).length
  const videoCount = book.lessons.filter(l => l.videoUrl).length

  return (
    <div className="min-h-screen bg-[#0a0f18] text-white pb-20">
      {/* Hero Section */}
      <div className="container mx-auto max-w-7xl pt-12 pb-12 px-4 md:px-6">
        <div className="bg-[#111827] rounded-2xl border border-white/10 p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Book Image */}
            <div className="relative w-32 h-44 md:w-40 md:h-56 bg-white/5 rounded-xl overflow-hidden shadow-2xl shrink-0 border border-white/10">
               {book.image ? (
                 <Image 
                   src={book.image} 
                   alt={book.title} 
                   fill 
                   className="object-cover"
                 />
               ) : (
                 <div className="w-full h-full flex items-center justify-center">
                    <BookIcon className="w-16 h-16 text-white/20" />
                 </div>
               )}
            </div>

            {/* Content */}
            <div className="flex-1 space-y-4">
              <h1 className="text-3xl md:text-5xl font-bold font-serif">{book.title}</h1>
              <p className="text-gray-400 text-lg leading-relaxed">
                {book.description}
              </p>
              
              <div className="flex flex-wrap gap-6 pt-2">
                 <div className="flex items-center gap-2 text-secondary text-sm">
                    <BookIcon className="h-4 w-4" />
                    <span>{book.lessons.length} Cutub</span>
                 </div>
                 {audioCount > 0 && (
                   <div className="flex items-center gap-2 text-secondary text-sm">
                      <Headphones className="h-4 w-4" />
                      <span>Audio Available</span>
                   </div>
                 )}
                 {videoCount > 0 && (
                    <div className="flex items-center gap-2 text-secondary text-sm">
                       <Play className="h-4 w-4" />
                       <span>Video Available</span>
                    </div>
                 )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lesson List */}
      <div className="container mx-auto max-w-7xl px-4 md:px-6 space-y-4 pt-8">
        <h2 className="text-2xl font-bold font-serif mb-6 flex items-center gap-2">
           <BookIcon className="h-6 w-6 text-secondary" />
           Cutubyada Labixiyey
        </h2>
        {book.lessons.map((lesson, index) => (
          <div 
            key={lesson.id} 
            className="group bg-[#111827] hover:bg-[#1f2937] border border-white/5 rounded-xl p-5 md:p-6 transition-all flex items-center gap-6"
          >
            {/* Number */}
            <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-full flex items-center justify-center text-secondary font-bold text-lg shrink-0">
               {index + 1}
            </div>

            {/* Title & Subtitle */}
            <div className="flex-1">
               <h3 className="text-lg md:text-xl font-bold font-serif">{lesson.title}</h3>
               <p className="text-sm text-gray-500">{lesson.subtitle}</p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 md:gap-4">
               {/* Listen */}
               <button 
                onClick={() => lesson.audioUrl && setActiveAudio(lesson.id)}
                disabled={!lesson.audioUrl}
                title="Dhageyso"
                className={cn(
                  "p-2 rounded-full transition-colors flex items-center gap-2",
                  lesson.audioUrl ? "text-white hover:bg-white/10" : "text-gray-700 cursor-not-allowed"
                )}
               >
                  <Headphones className="h-5 w-5" />
                  <span className="text-xs hidden md:block">Dhageyso</span>
               </button>

               {/* Watch */}
               <button 
                onClick={() => lesson.videoUrl && setActiveVideo(lesson.id)}
                disabled={!lesson.videoUrl}
                title="Daawo"
                className={cn(
                  "p-2 rounded-full transition-colors flex items-center gap-2",
                  lesson.videoUrl ? "text-white hover:bg-white/10" : "text-gray-700 cursor-not-allowed"
                )}
               >
                  <Play className="h-5 w-5" />
                  <span className="text-xs hidden md:block">Daawo</span>
               </button>

               {/* Downloads */}
               <div className="flex items-center border-l border-white/10 pl-2 md:pl-4 gap-2">
                 {lesson.audioDownloadUrl && (
                    <a 
                      href={lesson.audioDownloadUrl}
                      download
                      title="Download Audio"
                      className="p-2 text-secondary hover:bg-secondary/10 rounded-full transition-colors flex items-center gap-1"
                    >
                      <Download className="h-5 w-5" />
                      <span className="text-[10px] font-bold uppercase hidden md:block">Audio</span>
                    </a>
                 )}
                 {lesson.videoDownloadUrl && lesson.videoDownloadUrl !== "#" && (
                    <a 
                      href={lesson.videoDownloadUrl}
                      download
                      title="Download Video"
                      className="p-2 text-secondary hover:bg-secondary/10 rounded-full transition-colors flex items-center gap-1"
                    >
                      <Download className="h-5 w-5" />
                      <span className="text-[10px] font-bold uppercase hidden md:block">Video</span>
                    </a>
                 )}
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* Audio Popup */}
      {activeAudio && (
        <div className="fixed bottom-8 right-8 z-[100] animate-in slide-in-from-bottom-5">
           <div className="bg-secondary rounded-2xl shadow-2xl p-6 flex items-center gap-6 w-[350px] relative overflow-hidden group">
              {/* Audio Element (Hidden) */}
              <audio 
                src={book.lessons.find(l => l.id === activeAudio)?.audioUrl} 
                className="hidden"
                id="main-audio-player"
                autoPlay
              />

              {/* Background Glow */}
              <div className="absolute -inset-1 bg-white/20 blur opacity-25" />
              
              <button 
                onClick={() => setActiveAudio(null)}
                className="absolute top-2 right-2 text-white/50 hover:text-white"
              >
                 <X className="h-4 w-4" />
              </button>

              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                 <Volume2 className="text-white h-6 w-6" />
              </div>

              <div className="flex-1 overflow-hidden">
                 <h4 className="text-white font-bold text-sm truncate">
                   {book.lessons.find(l => l.id === activeAudio)?.title}
                 </h4>
                 <div className="mt-2 h-1 w-full bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-1/3" />
                 </div>
              </div>

              <button className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-secondary shadow-lg hover:scale-110 transition-transform shrink-0">
                 <Play className="h-5 w-5 ml-1 fill-current" />
              </button>
           </div>
        </div>
      )}

      {/* Video Modal */}
      {activeVideo && (() => {
        const lesson = book.lessons.find(l => l.id === activeVideo)
        const videoUrl = lesson?.videoUrl || ""
        const isYoutube = videoUrl.includes("youtube.com") || videoUrl.includes("youtu.be")
        
        let embedUrl = videoUrl
        if (isYoutube) {
           const videoId = videoUrl.includes("v=") ? videoUrl.split("v=")[1].split("&")[0] : videoUrl.split("/").pop()
           embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`
        }

        return (
          <div className="fixed inset-0 bg-black/90 z-[200] flex items-center justify-center p-4">
             <div className="bg-[#111827] w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl animate-in zoom-in-95">
                <div className="flex items-center justify-between p-4 border-b border-white/10">
                   <h3 className="font-bold text-lg">{lesson?.title}</h3>
                   <button onClick={() => setActiveVideo(null)} className="p-2 hover:bg-white/10 rounded-full">
                      <X className="h-6 w-6" />
                   </button>
                </div>
                <div className="aspect-video bg-black">
                   {isYoutube ? (
                     <iframe 
                       src={embedUrl} 
                       className="w-full h-full"
                       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                       allowFullScreen
                     />
                   ) : (
                     <video src={videoUrl} controls autoPlay className="w-full h-full" />
                   )}
                </div>
             </div>
          </div>
        )
      })()}
    </div>
  )
}
