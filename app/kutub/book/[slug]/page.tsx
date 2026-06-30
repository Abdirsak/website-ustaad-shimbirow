import Link from "next/link";
import Image from "next/image";
import { Book as BookIcon, ChevronRight, User, Calendar } from "lucide-react";
import { BookLessonsModal } from "@/components/book-lessons-modal";
import { buildApiUrl } from "@/lib/api";

type BackendBook = {
  _id: string;
  title: string;
  description?: string;
  slug?: string;
  coverImage?: string | null;
  document?: string | null;
  pages?: number;
  createdAt?: string;
  category?: {
    _id?: string;
    name?: string;
    slug?: string;
  } | null;
  createdBy?: {
    _id?: string;
    name?: string;
  } | null;
  isActive?: boolean;
};

type BackendLesson = {
  _id: string;
  title: string;
  description?: string;
  video?: string | null;
  file?: string | null;
  duration?: number | null;
  order?: number | null;
  createdAt?: string;
  book?: {
    _id?: string;
    title?: string;
  } | null;
};

type BooksResponse = {
  status?: boolean;
  data?: {
    books?: BackendBook[];
  };
};

type LessonsResponse = {
  status?: boolean;
  data?: {
    lessons?: BackendLesson[];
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

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let books: BackendBook[] = [];
  let lessons: BackendLesson[] = [];

  try {
    const [booksRes, lessonsRes] = await Promise.all([
      fetch(buildApiUrl("/books"), {
        cache: "no-store",
        headers: { Accept: "application/json" },
      }),
      fetch(buildApiUrl("/lessons"), {
        cache: "no-store",
        headers: { Accept: "application/json" },
      }),
    ]);

    if (booksRes.ok) {
      const booksPayload = (await booksRes.json()) as BooksResponse;
      books = booksPayload.data?.books ?? [];
    }

    if (lessonsRes.ok) {
      const lessonsPayload = (await lessonsRes.json()) as LessonsResponse;
      lessons = lessonsPayload.data?.lessons ?? [];
    }
  } catch {
    return (
      <div className="p-20 text-center">
        Xogta kutubta lama heli karo hadda.
      </div>
    );
  }

  const book = books.find(
    (item) => item.slug === slug && item.isActive !== false,
  );

  if (!book) {
    return <div className="p-20 text-center">Kutubkan lama helin.</div>;
  }

  const matchedLessons = lessons
    .filter((lesson) => lesson.book?._id === book._id)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-primary/5 border-b py-12 px-4 md:px-6 mb-10">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/kutub" className="hover:text-primary">
              Kutub
            </Link>
            {book.category?.slug && (
              <>
                <ChevronRight className="h-4 w-4" />
                <Link
                  href={`/kutub/${book.category.slug}`}
                  className="hover:text-primary"
                >
                  {book.category.name || book.category.slug}
                </Link>
              </>
            )}
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">{book.title}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold font-serif text-primary">
            {book.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
            {book.description || "Sharaxaad lama helin."}
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-background border rounded-xl p-6 shadow-sm">
              <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden bg-muted border">
                {book.coverImage ? (
                  <Image
                    src={book.coverImage}
                    alt={book.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <BookIcon className="h-12 w-12 text-muted-foreground/40" />
                  </div>
                )}
              </div>
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <User className="h-4 w-4 text-secondary" />
                  <span>{book.createdBy?.name || "Qoraa lama helin"}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4 text-secondary" />
                  <span>{formatDate(book.createdAt)}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <BookIcon className="h-4 w-4 text-secondary" />
                  <span>{book.pages ?? 0} pages</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-background border rounded-xl p-6 shadow-sm">
              <h2 className="text-2xl font-bold font-serif mb-6">
                Casharrada Kitaabka
              </h2>
              <BookLessonsModal lessons={matchedLessons} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
