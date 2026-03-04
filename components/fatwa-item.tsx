"use client"

import { useState } from "react"
import { ChevronDown, MessageSquare, Play, Video, Youtube } from "lucide-react"
import { cn } from "@/lib/utils"
import { Modal } from "@/components/modal"

interface FatwaItemProps {
  question: string
  answer: string
  videoUrl?: string
}

export function FatwaItem({ question, answer, videoUrl }: FatwaItemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  const isYouTube = videoUrl?.includes("youtube.com") || videoUrl?.includes("youtu.be")
  const isFacebook = videoUrl?.includes("facebook.com")

  const getYTEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/
    const match = url.match(regExp)
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : url
  }

  return (
    <>
      <div className="border border-border rounded-xl bg-card overflow-hidden transition-all duration-300 shadow-sm">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between p-4 text-left group"
        >
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
              <MessageSquare className="h-4 w-4 text-orange-600 dark:text-orange-500" />
            </div>
            <span className="text-foreground font-bold text-base group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors leading-snug">
              {question}
            </span>
          </div>
          <ChevronDown className={cn(
            "h-4 w-4 text-muted-foreground transition-transform duration-300 shrink-0 ml-3",
            isOpen && "rotate-180"
          )} />
        </button>

        <div className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}>
          <div className="overflow-hidden">
            <div className="p-4 pt-0 ml-12 border-l border-orange-500/20 space-y-3">
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                {answer}
              </p>
              
              {videoUrl && (
                <button
                  onClick={() => setIsVideoModalOpen(true)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-background hover:bg-muted border border-border rounded-lg text-xs font-bold text-foreground transition-colors"
                >
                  {isYouTube ? (
                    <Youtube className="h-3.5 w-3.5 text-red-600 dark:text-red-500" />
                  ) : isFacebook ? (
                    <Video className="h-3.5 w-3.5 text-blue-600 dark:text-blue-500" />
                  ) : (
                    <Video className="h-3.5 w-3.5" />
                  )}
                  <span>Daawo Jawaabta</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        title="Jawaabta (Muuqaal)"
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
