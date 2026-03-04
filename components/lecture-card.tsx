"use client"

import { useState } from "react"
import { Mic, Play, FileText, Download, Youtube, Video, Calendar, Clock, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Modal } from "@/components/modal"

interface LectureCardProps {
  title: string
  description: string
  date: string
  duration: string
  audioUrl?: string
  videoUrl?: string
  pdfUrl?: string
  downloadUrl?: string
}

export function LectureCard({
  title,
  description,
  date,
  duration,
  audioUrl,
  videoUrl,
  pdfUrl,
  downloadUrl,
}: LectureCardProps) {
  const [activeModal, setActiveModal] = useState<"audio" | "video" | "pdf" | null>(null)
  
  const isYouTube = videoUrl?.includes("youtube.com") || videoUrl?.includes("youtu.be")
  const isFacebook = videoUrl?.includes("facebook.com")

  // Function to get YouTube embed URL
  const getYTEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/
    const match = url.match(regExp)
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : url
  }

  // Handle Download All
  const handleDownloadAll = async () => {
    const downloadFile = (url: string, name: string) => {
      const link = document.createElement("a")
      link.href = url
      link.setAttribute("download", name)
      // Removing target="_blank" prevents the blank page
      // Browsers will still download if it's a file or navigates if it's a page
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }

    if (audioUrl && audioUrl !== "#") {
      downloadFile(audioUrl, `${title}-audio.mp3`)
      // Wait longer to ensure the browser doesn't block the second "automatic" download
      await new Promise(resolve => setTimeout(resolve, 1500))
    }

    if (pdfUrl && pdfUrl !== "#") {
      downloadFile(pdfUrl, `${title}-document.pdf`)
    }
  }

  // PDF Viewer URL
  const getPdfViewerUrl = (url: string) => {
    return `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`
  }

  return (
    <>
      <div className="flex flex-col md:flex-row items-start md:items-center p-5 bg-card border border-border rounded-2xl gap-5 hover:border-orange-500/30 transition-all group relative overflow-hidden shadow-sm">
        {/* Decorative Glow */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 blur-3xl rounded-full -mr-12 -mt-12 group-hover:bg-orange-500/10 transition-colors" />

        {/* Icon Circle */}
        <div className="h-16 w-16 rounded-full bg-orange-500 flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform">
          <Mic className="h-8 w-8 text-white fill-white/10" />
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-2 min-w-0">
          <h3 className="text-lg md:text-xl font-bold text-foreground group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors duration-300">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 max-w-2xl">
            {description}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground font-medium">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-orange-500/70" />
              {date}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-orange-500/70" />
              {duration}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto mt-4 md:mt-0 lg:shrink-0">
          {/* Listen Button */}
          <button 
            onClick={() => audioUrl && setActiveModal("audio")}
            className="flex items-center gap-2 px-4 py-2 bg-background hover:bg-muted border border-border rounded-xl text-xs font-bold text-foreground transition-all hover:border-orange-500/40 shadow-sm group/btn"
          >
            <Play className="h-3.5 w-3.5 fill-foreground group-hover/btn:fill-orange-600 dark:group-hover/btn:fill-orange-500 transition-colors" />
            <span>Dhageyso</span>
          </button>

          {/* Watch Button (Daawo) */}
          {videoUrl && (
            <button 
              className="flex items-center gap-2 px-4 py-2 bg-background hover:bg-muted border border-border rounded-xl text-xs font-bold text-foreground transition-all hover:border-orange-500/40 shadow-sm group/btn"
              onClick={() => setActiveModal("video")}
            >
              {isYouTube ? (
                <Youtube className="h-4 w-4 text-red-600 dark:text-red-500 group-hover/btn:scale-110 transition-transform" />
              ) : isFacebook ? (
                <Video className="h-4 w-4 text-blue-600 dark:text-blue-500 group-hover/btn:scale-110 transition-transform" />
              ) : (
                <Video className="h-4 w-4 group-hover/btn:scale-110 transition-transform" />
              )}
              <span>Daawo</span>
            </button>
          )}

          {/* Icon Only Buttons */}
          <div className="flex items-center gap-1.5 ml-auto lg:ml-0">
            {pdfUrl && (
              <button 
                onClick={() => setActiveModal("pdf")}
                className="p-2.5 text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent hover:border-border rounded-lg transition-all" 
                title="Garabka / Notes"
              >
                <FileText className="h-4 w-4" />
              </button>
            )}
            <button 
              onClick={handleDownloadAll}
              className="p-2.5 text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent hover:border-border rounded-lg transition-all" 
              title="Download All (Audio, Video, PDF)"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Popups */}
      <Modal 
        isOpen={activeModal === "audio"} 
        onClose={() => setActiveModal(null)}
        title={`${title} - Dhageyso`}
      >
        <div className="p-10 flex flex-col items-center justify-center space-y-6 bg-background">
          <div className="h-20 w-20 rounded-full bg-orange-500 flex items-center justify-center animate-pulse shadow-xl">
            <Mic className="h-10 w-10 text-white" />
          </div>
          <audio controls className="w-full max-w-md">
            <source src={audioUrl} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
          <p className="text-muted-foreground text-xs font-medium uppercase tracking-widest">Sheekh Dr. Cabdifataax Xasan Shimbirow</p>
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === "video"} 
        onClose={() => setActiveModal(null)}
        title={`${title} - Daawo`}
      >
        <div className="aspect-video w-full bg-black">
          {isYouTube ? (
            <iframe
              width="100%"
              height="100%"
              src={getYTEmbedUrl(videoUrl || "")}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          ) : isFacebook ? (
            <iframe 
              src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(videoUrl || "")}&show_text=0&width=560`}
              width="100%" 
              height="100%" 
              style={{ border: "none", overflow: "hidden" }} 
              scrolling="no" 
              frameBorder="0" 
              allowFullScreen={true} 
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            ></iframe>
          ) : (
            <video controls className="w-full h-full">
              <source src={videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === "pdf"} 
        onClose={() => setActiveModal(null)}
        title={`${title} - PDF`}
      >
        <div className="h-[70vh] w-full bg-slate-900">
          <iframe
            src={pdfUrl && pdfUrl !== "#" ? getPdfViewerUrl(pdfUrl) : ""}
            className="w-full h-full border-none"
            title="PDF Viewer"
          ></iframe>
        </div>
      </Modal>
    </>
  )
}
