import Link from "next/link";
import Image from "next/image";
import { Book as BookIcon, ChevronRight } from "lucide-react";
import { buildApiUrl } from "@/lib/api";

type BackendBook = {
  _id: string;
  title: string;
  description?: string;
  slug?: string;
  coverImage?: string | null;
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

type BooksResponse = {
  status?: boolean;
  data?: {
    books?: BackendBook[];
  };
};

function prettifySlug(value: string): string {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default async function KutubListingPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  let books: BackendBook[] = [];

  try {
    const response = await fetch(buildApiUrl("/books"), {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      const payload = (await response.json()) as BooksResponse;
      books = payload.data?.books ?? [];
    }
  } catch {
    books = [];
  }

  const filteredBooks = books.filter(
    (book) => book.isActive !== false && book.category?.slug === category,
  );

  const categoryLabel =
    filteredBooks[0]?.category?.name || prettifySlug(category);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Page Header */}
      <div className="bg-primary/5 border-b py-12 px-4 md:px-6 mb-12">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/kutub" className="hover:text-primary">
              Kutub
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">{categoryLabel}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold font-serif text-primary">
            {categoryLabel}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            Ka baro kutubta {categoryLabel} oo ay kuu diyaariyeen culimada.
          </p>
        </div>
      </div>

      {/* Grid of Cards */}
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <div
                key={book._id}
                className="group bg-background border rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col h-full"
              >
                {/* Image Section */}
                <div className="relative h-48 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 z-10 transition-opacity group-hover:bg-black/50" />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-secondary text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                      {categoryLabel}
                    </span>
                  </div>

                  {book.coverImage ? (
                    <Image
                      src={book.coverImage}
                      alt={book.title}
                      fill
                      className="object-cover transition-transform group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-muted flex items-center justify-center">
                      <BookIcon className="h-12 w-12 text-muted-foreground/30" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold font-serif mb-2 line-clamp-1 group-hover:text-secondary transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                    {book.description || "Sharaxaad lama helin."}
                  </p>

                  <div className="mt-auto space-y-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground">
                        Author:
                      </span>
                      <span>{book.createdBy?.name || "Qoraa lama helin"}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="text-secondary">
                        <BookIcon className="h-5 w-5" />
                      </div>
                      {book.slug ? (
                        <Link
                          href={`/kutub/book/${book.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-secondary transition-colors"
                        >
                          Hel Faah faahin
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      ) : (
                        <span className="text-sm text-muted-foreground">
                          Faahfaahin lama helin
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center border-2 border-dashed rounded-xl">
              <BookIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-muted-foreground italic">
                Wali wax kutub ah laguma soo biirin qeybtaan.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
