"use client";

import { useEffect, useMemo, useState } from "react";
import { Mic } from "lucide-react";
import { LectureCard } from "@/components/lecture-card";
import { buildApiUrl } from "@/lib/api";
import { cn } from "@/lib/utils";

type TabType = "qudbad" | "muxaadaro";

type BackendLecture = {
  _id: string;
  title: string;
  description?: string;
  image?: string | null;
  videoFile?: string | null;
  category?: string | null;
  type?: string | null;
  createdBy?: {
    _id?: string;
    name?: string;
  } | null;
  featured?: boolean;
  isActive?: boolean;
  createdAt?: string;
};

type LecturesResponse = {
  status: boolean;
  data?: {
    lectures?: BackendLecture[];
    sermons?: BackendLecture[];
  };
};

type UICardLecture = {
  id: string;
  title: string;
  description: string;
  date: string;
  author: string;
  category: TabType;
  imageUrl?: string;
  videoUrl?: string;
};

function resolveImageUrl(value?: string | null): string | undefined {
  if (!value) return undefined;
  const image = value.trim();
  if (!image) return undefined;
  if (image.toLowerCase().includes("no-image")) return undefined;
  if (image.startsWith("data:image/")) return image;
  if (image.startsWith("/") || /^https?:\/\//i.test(image)) return image;
  return image;
}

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

export default function MuxaadaroPage() {
  const [activeTab, setActiveTab] = useState<TabType>("qudbad");
  const [lectures, setLectures] = useState<UICardLecture[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadLectures = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(buildApiUrl("/lectures"), {
          signal: controller.signal,
          cache: "no-store",
        });
        const sermonsResponse = await fetch(buildApiUrl("/sermons"), {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok || !sermonsResponse.ok) {
          throw new Error(
            `Failed with status lectures=${response.status}, sermons=${sermonsResponse.status}`,
          );
        }

        const payload = (await response.json()) as LecturesResponse;
        const sermonsPayload =
          (await sermonsResponse.json()) as LecturesResponse;

        const lectureList = payload.data?.lectures ?? [];
        const sermonsList =
          sermonsPayload.data?.sermons ?? sermonsPayload.data?.lectures ?? [];

        const mapByCategory = (
          items: BackendLecture[],
          category: TabType,
        ): UICardLecture[] =>
          items
            .filter((item) => item.isActive !== false)
            .map((item) => ({
              id: item._id,
              title: item.title,
              description: item.description || "Sharaxaad lama helin.",
              date: formatDate(item.createdAt),
              author: item.createdBy?.name || "Qoraa lama helin",
              category,
              imageUrl: resolveImageUrl(item.image),
              videoUrl: item.videoFile || undefined,
            }));

        const mapped = [
          ...mapByCategory(lectureList, "qudbad"),
          ...mapByCategory(sermonsList, "muxaadaro"),
        ];

        setLectures(mapped);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError("Xogta muxaadarooyinka lama heli karo hadda.");
      } finally {
        setIsLoading(false);
      }
    };

    void loadLectures();
    return () => controller.abort();
  }, []);

  const filteredLectures = useMemo(() => {
    return lectures.filter((lecture) => lecture.category === activeTab);
  }, [lectures, activeTab]);

  return (
    <div className="min-h-screen bg-background text-foreground pt-16 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-5 mb-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-orange-200 bg-orange-50 text-orange-700 dark:bg-orange-950/30 dark:border-orange-800 dark:text-orange-400 tracking-wide text-xs font-semibold uppercase">
            <Mic className="h-3.5 w-3.5 fill-current" />
            <span>Muxaadarooyinka</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-serif text-primary">
            Muxaadarooyinka & <span className="text-secondary">Qudbadaha</span>
          </h1>

          <p className="max-w-2xl text-muted-foreground text-base md:text-lg font-medium leading-relaxed">
            Dhageyso muxaadarooyinka iyo qudbadaha jimcaha ee ay jeediyay Sheekh
            Dr. Cabdifataax.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 bg-muted/50 border border-border rounded-full shadow-lg">
            <button
              onClick={() => setActiveTab("qudbad")}
              className={cn(
                "px-10 py-3 rounded-full text-sm font-bold transition-all duration-300 transform",
                activeTab === "qudbad"
                  ? "bg-secondary text-secondary-foreground shadow-md scale-105"
                  : "bg-transparent text-muted-foreground hover:text-foreground hover:bg-background/60",
              )}
            >
              Qudbadaha Jimcaha
            </button>
            <button
              onClick={() => setActiveTab("muxaadaro")}
              className={cn(
                "px-10 py-3 rounded-full text-sm font-bold transition-all duration-300 transform",
                activeTab === "muxaadaro"
                  ? "bg-secondary text-secondary-foreground shadow-md scale-105"
                  : "bg-transparent text-muted-foreground hover:text-foreground hover:bg-background/60",
              )}
            >
              Muxaadarooyinka
            </button>
          </div>
        </div>

        {/* List */}
        <div className="max-w-6xl mx-auto space-y-6">
          {isLoading && (
            <div className="py-24 text-center text-muted-foreground">
              Fadlan sug, xogta ayaa soo socota...
            </div>
          )}

          {!isLoading && error && (
            <div className="py-24 text-center">
              <p className="text-lg text-destructive">{error}</p>
            </div>
          )}

          {!isLoading &&
            !error &&
            filteredLectures.map((lecture) => (
              <LectureCard
                key={lecture.id}
                title={lecture.title}
                description={lecture.description}
                date={lecture.date}
                author={lecture.author}
                imageUrl={lecture.imageUrl}
                videoUrl={lecture.videoUrl}
              />
            ))}

          {!isLoading && !error && filteredLectures.length === 0 && (
            <div className="py-32 text-center">
              <div className="h-20 w-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6 border border-border">
                <Mic className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-lg">
                {activeTab === "qudbad"
                  ? "Ma jiraan wax qudbado jimco ah oo hadda la heli karo."
                  : "Ma jiraan wax muxaadarooyin ah oo hadda la heli karo."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
