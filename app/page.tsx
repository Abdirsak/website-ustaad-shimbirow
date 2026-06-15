import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BooksSection } from "@/components/books-section";
import { FridayLecturesSection } from "@/components/friday-lectures";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden bg-background text-foreground">
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column: Text Content */}
            <div className="flex flex-col items-start space-y-6 text-left">
              
              <div className="space-y-2">
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-primary font-pacifico">
                  BARO DIINTAADA & DHAQANKAAGA
                </h1>
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-secondary font-pacifico">
                  OO MARTI HAKA NOQON
                </h1>
              </div>
              
              <p className="max-w-[600px] text-lg text-muted-foreground leading-relaxed">
                Websiteka waxaa loogu tala galay in lagu baro diinta Islaamka.
                Ka hel muxaadarooyin, kutub, iyo su'aalo & jawaabo diini ah oo
                ay jeediyay Sheekh Dr. Cabdifataax Xasan Shimbirow.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
                <Link
                  href="/lectures"
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-secondary px-8 text-base font-medium text-secondary-foreground shadow-lg transition-transform hover:scale-105 hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <span className="mr-2">📖</span>
                  Bilow Barashada
                </Link>
                <Link
                  href="/videos"
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-input bg-muted/50 px-8 text-base font-medium text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <span className="mr-2">▷</span>
                  Daawo Muxaadarooyinka
                </Link>
              </div>
            </div>

            {/* Right Column: Image with Decorative Elements */}
            <div className="relative flex justify-center items-center">
               {/* Decorative Circles */}
               <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl scale-110"></div>
               <div className="relative h-[250px] w-[250px] md:h-[350px] md:w-[350px] rounded-full border-4 border-primary/20 dark:border-orange-900/30 p-2 shadow-2xl bg-background">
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
