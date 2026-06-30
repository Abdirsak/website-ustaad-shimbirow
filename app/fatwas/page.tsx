"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, MessageCircleQuestion, User } from "lucide-react";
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

export default function FatwasPage() {
  const [fatwas, setFatwas] = useState<BackendFatwa[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadFatwas = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(buildApiUrl("/fatwas"), {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`Failed with status ${response.status}`);
        }

        const payload = (await response.json()) as FatwasResponse;
        const list = payload.data?.fatwas ?? [];
        setFatwas(list.filter((item) => item.isActive !== false));
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError("Xogta fatwooyinka lama heli karo hadda.");
      } finally {
        setIsLoading(false);
      }
    };

    void loadFatwas();
    return () => controller.abort();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground pt-16 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-5 mb-10">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-orange-200 bg-orange-50 text-orange-700 dark:bg-orange-950/30 dark:border-orange-800 dark:text-orange-400 tracking-wide text-xs font-semibold uppercase">
            <MessageCircleQuestion className="h-3.5 w-3.5" />
            <span>Fatwoyinka</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-serif text-primary">
            Su&apos;aalaha & <span className="text-secondary">Jawaabaha</span>
          </h1>

          <p className="max-w-2xl text-muted-foreground text-base md:text-lg font-medium leading-relaxed">
            Akhri ama daawo fatwooyinka diinta Islaamka ee su&apos;aalaha la is
            waydiiyo.
          </p>
        </div>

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
            fatwas.map((fatwa) => {
              const imageUrl = resolveImage(fatwa.image);

              return (
                <div
                  key={fatwa._id}
                  className="bg-card border border-border rounded-2xl p-6 md:p-7 shadow-sm"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    {imageUrl ? (
                      <div className="relative w-full md:w-40 h-28 md:h-32 rounded-xl overflow-hidden border border-border shrink-0">
                        <Image
                          src={imageUrl}
                          alt={fatwa.topic || fatwa.question || "Fatwa"}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-full md:w-40 h-28 md:h-32 rounded-xl bg-muted border border-border shrink-0 flex items-center justify-center">
                        <MessageCircleQuestion className="h-9 w-9 text-muted-foreground" />
                      </div>
                    )}

                    <div className="flex-1">
                      <div className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-secondary/15 text-secondary mb-3">
                        {fatwa.topic || "Mowduuc lama helin"}
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold mb-2">
                        {fatwa.question || "Su'aal lama helin"}
                      </h3>

                      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <User className="h-4 w-4 text-secondary" />
                          {fatwa.createdBy?.name || "Qoraa lama helin"}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-4 w-4 text-secondary" />
                          {formatDate(fatwa.createdAt)}
                        </span>
                      </div>

                      <div className="mt-5">
                        {fatwa.slug ? (
                          <Link
                            href={`/fatwas/${fatwa.slug}`}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border bg-muted hover:bg-muted/70 font-semibold transition-colors"
                          >
                            Hel Faahfaahin
                          </Link>
                        ) : (
                          <span className="text-sm text-muted-foreground">
                            Faahfaahin lama heli karo.
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

          {!isLoading && !error && fatwas.length === 0 && (
            <div className="py-24 text-center border-2 border-dashed rounded-xl">
              <p className="text-muted-foreground">
                Wali wax fatwooyin ah lama heli karo.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
