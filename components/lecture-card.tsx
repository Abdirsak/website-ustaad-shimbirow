"use client"

import { useState } from "react"
import { Mic, Youtube, Video, Calendar, User } from "lucide-react"
import { Modal } from "@/components/modal"

interface LectureCardProps {
  title: string
  description: string
  date: string
  author: string
  imageUrl?: string
  videoUrl?: string
}

export function LectureCard({
  title,
  description,
  date,
  author,
  imageUrl,
  videoUrl,
}: LectureCardProps) {
  const [activeModal, setActiveModal] = useState<"video" | null>(null)
  const [imageFailed, setImageFailed] = useState(false)
  
  const isYouTube = videoUrl?.includes("youtube.com") || videoUrl?.includes("youtu.be")
  const isFacebook = videoUrl?.includes("facebook.com")

  // Function to get YouTube embed URL
  const getYTEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/
    const match = url.match(regExp)
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : url
  }

  return (
    <>
      <div className="flex flex-col md:flex-row items-start md:items-center p-6 bg-card border border-border rounded-2xl gap-6 hover:border-orange-300 dark:hover:border-orange-500/30 transition-all group relative overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 dark:bg-orange-500/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-orange-500/20 dark:group-hover:bg-orange-500/10 transition-colors" />

        {/* Thumbnail / Icon */}
        {imageUrl && !imageFailed ? (
          <div className="h-20 w-20 rounded-2xl overflow-hidden shrink-0 border border-border bg-muted group-hover:scale-105 transition-transform">
            <img
              src={imageUrl}
              alt={title}
              className="h-full w-full object-cover"
              onError={() => setImageFailed(true)}
            />
          </div>
        ) : (
          <div className="h-20 w-20 rounded-full bg-orange-500 flex items-center justify-center shrink-0 shadow-[0_0_25px_rgba(249,115,22,0.3)] group-hover:scale-105 transition-transform">
            <Mic className="h-10 w-10 text-white fill-white/10" />
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 space-y-3">
          <h3 className="text-2xl font-bold text-foreground group-hover:text-secondary transition-colors duration-300">
            {title}
          </h3>
          <p className="text-muted-foreground text-base leading-relaxed line-clamp-2 max-w-2xl">
            {description}
          </p>
          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground font-medium">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-orange-500/70" />
              {date}
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-orange-500/70" />
              {author}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center w-full md:w-auto mt-6 md:mt-0 lg:shrink-0">
          {videoUrl && (
            <button
              className="ml-auto flex items-center gap-2.5 px-6 py-3 bg-gradient-to-b from-muted to-muted/70 hover:to-muted border border-border rounded-2xl text-sm font-bold text-foreground transition-all hover:border-orange-300 dark:hover:border-orange-500/40 shadow-[0_6px_16px_rgba(15,23,42,0.08)] group/btn"
              onClick={() => setActiveModal("video")}
            >
              {isYouTube ? (
                <Youtube className="h-4 w-4 text-red-500 group-hover/btn:scale-110 transition-transform" />
              ) : isFacebook ? (
                <Video className="h-4 w-4 text-blue-500 group-hover/btn:scale-110 transition-transform" />
              ) : (
                <Video className="h-4 w-4 group-hover/btn:scale-110 transition-transform" />
              )}
              <span>Daawo</span>
            </button>
          )}
        </div>
      </div>

      {/* Popups */}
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
    </>
  )
}
