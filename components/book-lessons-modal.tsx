"use client"

import { useMemo, useState } from "react"
import { Clock, Play, X } from "lucide-react"

type LessonItem = {
  _id: string
  title: string
  description?: string
  video?: string | null
  duration?: number | null
  order?: number | null
  createdAt?: string
}

function formatDate(value?: string): string {
  if (!value) return "Taariikh lama helin"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "Taariikh lama helin"
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

function getYoutubeEmbedUrl(url?: string | null): string | null {
  if (!url) return null
  const value = url.trim()
  if (!value) return null

  const match = value.match(
    /^.*(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*$/
  )
  if (match && match[1] && match[1].length === 11) {
    return `https://www.youtube.com/embed/${match[1]}`
  }

  return value.includes("youtube.com/embed/") ? value : null
}

export function BookLessonsModal({ lessons }: { lessons: LessonItem[] }) {
  const [activeVideo, setActiveVideo] = useState<LessonItem | null>(null)
  const embedUrl = useMemo(
    () => getYoutubeEmbedUrl(activeVideo?.video || null),
    [activeVideo]
  )

  return (
    <>
      <div className="space-y-4">
        {lessons.length > 0 ? (
          lessons.map((lesson, index) => (
            <div
              key={lesson._id}
              className="border rounded-xl p-4 md:p-5 flex flex-col md:flex-row md:items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-muted border flex items-center justify-center text-sm font-bold shrink-0">
                {lesson.order || index + 1}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">{lesson.title}</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  {lesson.description || "Sharaxaad lama helin."}
                </p>
                <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {lesson.duration ?? 0} min
                  </span>
                  <span>{formatDate(lesson.createdAt)}</span>
                </div>
              </div>
              {getYoutubeEmbedUrl(lesson.video) ? (
                <button
                  onClick={() => setActiveVideo(lesson)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border bg-muted hover:bg-muted/70 font-semibold transition-colors"
                >
                  <Play className="h-4 w-4" />
                  Daawo
                </button>
              ) : (
                <span className="text-sm text-muted-foreground">Video lama helin</span>
              )}
            </div>
          ))
        ) : (
          <div className="py-12 text-center border-2 border-dashed rounded-xl">
            <p className="text-muted-foreground">Casharro lama helin kitaabkan.</p>
          </div>
        )}
      </div>

      {activeVideo && (
        <div className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-4xl bg-background border border-border rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-bold text-lg">{activeVideo.title}</h3>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-2 rounded-md hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  className="w-full h-full"
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  Video lama daawan karo.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
