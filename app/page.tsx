import Link from "next/link";
import { BookOpen, Play } from "lucide-react";
import { BooksSection } from "@/components/books-section";
import { FridayLecturesSection } from "@/components/friday-lectures";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background py-10 text-foreground sm:py-14 lg:py-20">
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
            
            {/* Left Column: Text Content */}
            <div className="flex min-w-0 flex-col items-center space-y-5 text-center sm:space-y-6 lg:items-start lg:text-left">
              
              <div className="w-full space-y-2">
                <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-primary min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                  BARO DIINTAADA & DHAQANKAAGA
                </h1>
                <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-secondary min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                  OO MARTI HAKA NOQON
                </h2>
              </div>
              
              <p className="max-w-[600px] text-base leading-relaxed text-muted-foreground sm:text-lg">
                Websiteka waxaa loogu tala galay in lagu baro diinta Islaamka.
                Ka hel muxaadarooyin, kutub, iyo su&apos;aalo & jawaabo diini ah oo
                ay jeediyay Sheekh Dr. Cabdifataax Xasan Shimbirow.
              </p>
              
              <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
                <Link
                  href="/lectures"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-secondary px-5 py-3 text-center text-sm font-medium text-secondary-foreground shadow-lg transition-transform hover:scale-[1.02] hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring sm:w-auto sm:px-8 sm:text-base"
                >
                  <BookOpen className="mr-2 h-5 w-5 shrink-0" aria-hidden="true" />
                  Bilow Barashada
                </Link>
                <Link
                  href="/videos"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-input bg-muted/50 px-5 py-3 text-center text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring sm:w-auto sm:px-8 sm:text-base"
                >
                  <Play className="mr-2 h-5 w-5 shrink-0" aria-hidden="true" />
                  Daawo Muxaadarooyinka
                </Link>
              </div>
            </div>

            {/* Right Column: Image with Decorative Elements */}
            <div className="relative flex items-center justify-center px-4 sm:px-0">
               {/* Decorative Circles */}
               <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl scale-110"></div>
               <div className="relative aspect-square w-full max-w-[240px] rounded-full border-4 border-primary/20 bg-background p-2 shadow-2xl min-[400px]:max-w-[280px] sm:max-w-[330px] lg:max-w-[350px] dark:border-orange-900/30">
                  <div className="h-full w-full rounded-full overflow-hidden border border-primary/30 dark:border-orange-800 relative">
                    {/* Image */}
                     <div 
                        className="absolute inset-0 bg-cover bg-center rounded-full"
                        style={{ backgroundImage: 'url(/images/side.jpeg)' }}
                        role="img"
                        aria-label="Sheikh Dr. Cabdifataax Xasan Shimbirow"
                     />
                  </div>
                  
                  {/* Orbits / Dots decoration */}
                   <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 h-6 w-6 rounded-full bg-primary dark:bg-secondary border-4 border-background"></div>
                   <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-3 h-6 w-6 rounded-full bg-primary/50 dark:bg-secondary/50 border-4 border-background"></div>
                   <div className="absolute left-0 top-1/2 -translate-x-3 -translate-y-1/2 h-6 w-6 rounded-full bg-primary dark:bg-secondary border-4 border-background"></div>
                   <div className="absolute right-0 top-1/2 translate-x-3 -translate-y-1/2 h-6 w-6 rounded-full bg-primary dark:bg-secondary border-4 border-background"></div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Feature Section */}
      <BooksSection />
      <FridayLecturesSection />
    </div>
  );
}
