import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  ChevronRight,
  MessageCircleQuestion,
  User,
} from "lucide-react";
import { buildApiUrl } from "@/lib/api";

type BackendFatwa = {
  _id: string;
  question?: string;
  topic?: string;
  slug?: string;
  answer?: string | null;
  image?: string | null;
  videoFile?: string | null;
  isActive?: boolean;
  createdAt?: string;
  createdBy?: {
    _id?: string;
    name?: string;
  } | null;
};

type FatwasResponse = {
  status?: boolean;
  data?: {
    fatwas?: BackendFatwa[];
  };
};

function formatDate(value?: string): string {
  if (!value) return "Taariikh lama helin";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Taariikh lama helin";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function resolveImage(value?: string | null): string | null {
  if (!value) return null;
  const image = value.trim();
  if (!image || image.toLowerCase().includes("no-image")) return null;
  if (image.startsWith("data:image/")) return image;
  if (image.startsWith("/") || /^https?:\/\//i.test(image)) return image;
  return null;
}

function getYoutubeEmbedUrl(url?: string | null): string | null {
  if (!url) return null;
  const value = url.trim();
  if (!value) return null;

  const match = value.match(
    /^.*(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*$/,
  );
  if (match && match[1] && match[1].length === 11) {
    return `https://www.youtube.com/embed/${match[1]}`;
  }

  return value.includes("youtube.com/embed/") ? value : null;
}

export default async function FatwaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let fatwas: BackendFatwa[] = [];
  try {
    const response = await fetch(buildApiUrl("/fatwas"), {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (response.ok) {
      const payload = (await response.json()) as FatwasResponse;
      fatwas = payload.data?.fatwas ?? [];
    }
  } catch {
    return (
      <div className="p-20 text-center">
        Xogta fatwooyinka lama heli karo hadda.
      </div>
    );
  }

  const fatwa = fatwas.find(
    (item) => item.slug === slug && item.isActive !== false,
  );
  if (!fatwa) {
    return <div className="p-20 text-center">Fatwadan lama helin.</div>;
  }

  const imageUrl = resolveImage(fatwa.image);
  const embedUrl = getYoutubeEmbedUrl(fatwa.videoFile);
  const hasAnswer = Boolean(fatwa.answer && fatwa.answer.trim());
  const hasVideo = Boolean(fatwa.videoFile && fatwa.videoFile.trim());

  return (
    <div className="min-h-screen bg-background text-foreground pt-16 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/fatwas" className="hover:text-primary">
            Fatwoyinka
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground font-medium">Faahfaahin</span>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
          <div className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-secondary/15 text-secondary mb-3">
            {fatwa.topic || "Mowduuc lama helin"}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-serif mb-3">
            {fatwa.question || "Su&apos;aal lama helin"}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-secondary" />
              {fatwa.createdBy?.name || "Qoraa lama helin"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-secondary" />
              {formatDate(fatwa.createdAt)}
            </span>
          </div>

          {imageUrl ? (
            <div className="relative w-full h-56 md:h-72 rounded-xl overflow-hidden border border-border mb-6">
              <Image
                src={imageUrl}
                alt={fatwa.topic || fatwa.question || "Fatwa"}
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <div className="w-full h-40 rounded-xl bg-muted border border-border mb-6 flex items-center justify-center">
              <MessageCircleQuestion className="h-10 w-10 text-muted-foreground" />
            </div>
          )}

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-bold mb-3">Jawaabta</h2>
              {hasAnswer ? (
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {fatwa.answer}
                </p>
              ) : (
                <p className="text-muted-foreground italic">
                  Jawaab qoraal ah lama gelin.
                </p>
              )}
            </section>

            <section>
              <h2 className="text-xl font-bold mb-3">Video Jawaabta</h2>
              {hasVideo ? (
                <div className="aspect-video w-full bg-black rounded-xl overflow-hidden border border-border">
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      className="w-full h-full"
                      title={fatwa.question || "Fatwa Video"}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      src={fatwa.videoFile || ""}
                      controls
                      className="w-full h-full"
                    />
                  )}
                </div>
              ) : (
                <p className="text-muted-foreground italic">
                  Video jawaab ah lama gelin.
                </p>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
