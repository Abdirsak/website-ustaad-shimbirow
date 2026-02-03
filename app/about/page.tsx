import { Bookmark, Book, Shield, MapPin, Building2, Users2, Mic } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-6 pb-8 md:pb-12 px-4 md:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="bg-background rounded-2xl border shadow-lg p-8 md:p-12 text-left space-y-6">
          
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-sm font-medium text-orange-600 dark:bg-orange-950/30 dark:border-orange-800 dark:text-orange-400">
               <span className="text-secondary">
                  <Bookmark className="h-4 w-4" />
               </span>
               Warbixin Kooban
            </div>

            {/* Title - Using Pacifico font */}
            <h1 className="text-3xl md:text-5xl font-bold font-pacifico tracking-tight text-primary">
              Sheekh Dr. Cabdifataax Xasan Shimbirow
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Caalim Soomaaliyeed oo si weyn loogu yaqaan fidinta diinta Islaamka iyo wacyigelinta bulshada.
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-20 px-4 md:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Main Column (Left) */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Bio Section */}
              <div className="bg-background rounded-xl border p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 bg-secondary rounded-full"></div>
                  <h2 className="text-2xl font-bold font-serif">Barashada Diinta iyo Cilmigiisa</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Sheekh Cabdifataax wuxuu aqoontiisa ka kasbaday culimada waaweyn ee Soomaaliyeed iyo duruus badan oo uu ka bartay kutubta diinta Islaamka. Wuxuu aad ugu xeel dheer yahay tafsiirka Qur'anka, caqiidada saxda ah, fiqiga Islaamka, siirada Nabiga (SCW), iyo tarbiyada iyo akhlaaqda Muslimiinta.
                </p>
              </div>

              {/* Skills Grid Section - Wrapped in Card */}
              <div className="bg-background rounded-xl border p-8 shadow-sm space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 bg-secondary rounded-full"></div>
                  <h2 className="text-2xl font-bold font-serif">Aqoontiisa</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <SkillCard 
                    icon={Book}
                    title="Tafsiirka Qur'anka"
                    description="Sharaxaad qoto dheer oo Qur'anka ah"
                  />
                  <SkillCard 
                   icon={Shield}
                   title="Caqiidada Saxda ah"
                   description="Barashada aasaaska iimanka"
                  />
                   <SkillCard 
                    icon={Book}
                    title="Fiqiga Islaamka"
                    description="Axkaamta iyo xukumaha diinta"
                  />
                   <SkillCard 
                    icon={Shield}
                    title="Siirada Nabiga (SCW)"
                    description="Taariikh nololeedkii Rasuulka"
                  />
                </div>
              </div>

              {/* Kutubta Section */}
              <div className="bg-background rounded-xl border p-8 shadow-sm space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 bg-secondary rounded-full"></div>
                  <h2 className="text-2xl font-bold font-serif">Kutubta Uu Ku Fiican Yahay</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Sheekhu wuxuu si qoto dheer u sharxay kutub kala duwan oo muhiim u ah aqoonta diinta:
                </p>
                <div className="grid grid-cols-1 gap-3 pt-2">
                  <BookListItem text="Tafsiirka Qur'anka Kariimka" />
                  <BookListItem text="Kitaabka Tawxiidka (Imaam Maxamed bin Cabdulwahaab)" />
                  <BookListItem text="Riyaadu Saalixiin (Imaam An-Nawawi)" />
                  <BookListItem text="Bulug Al-Maram" />
                  <BookListItem text="Umdatu Al-Ahkaam" />
                  <BookListItem text="Ar-Raheeq Al-Makhtuum (Siirada Nabiga)" />
                  <BookListItem text="Zaad Al-Ma'aad" />
                </div>
              </div>

              {/* Doorkiisa Bulshada */}
              <div className="bg-background rounded-xl border p-8 shadow-sm space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 bg-secondary rounded-full"></div>
                  <h2 className="text-2xl font-bold font-serif">Doorkiisa Bulshada</h2>
                </div>
                <div className="grid grid-cols-1 gap-4 pt-2">
                  <PeopleListItem text="Wacyigelinta qoysaska" />
                  <PeopleListItem text="Kafaala-qaadista agoonta" />
                  <PeopleListItem text="Dhibaatooyinka fatahaadaha wabiyada iyo xal u helistooda" />
                  <PeopleListItem text="Barashada jiilasha cusub ee diinta Islaamka" />
                </div>
              </div>

            </div>

            {/* Sidebar (Right) */}
            <div className="space-y-8">
              
              {/* Manhal Card */}
              <div className="bg-background rounded-xl border p-8 shadow-sm space-y-4">
                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-white mb-6">
                   <Building2 className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold font-serif">Hay'adda Manhal</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Sheekh Cabdifataax Xasan Shimbirow wuxuu madax u yahay hay'adda Manhal, oo ah hay'ad u taagan daryeelka agoonta iyo danyarta Soomaaliyeed.
                </p>
                <ul className="space-y-2 pt-2">
                  <ListItem text="Kafaala-qaadista agoonta" />
                  <ListItem text="Taageerada dadka danyarta ah" />
                  <ListItem text="Waxbarashada caruurta" />
                  <ListItem text="Caawinta qoysaska saboolka ah" />
                </ul>
              </div>

              {/* Baraha Card */}
              <div className="bg-background rounded-xl border p-8 shadow-sm space-y-4">
                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-white mb-6">
                   <Mic className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold font-serif">Baraha uu Ka Shaqeeyo</h3>
                <div className="space-y-4 pt-2">
                   <div className="flex flex-col gap-1">
                      <span className="text-secondary font-bold text-sm">YouTube: <span className="font-normal text-muted-foreground">Fariimaha Qur'anka</span></span>
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="text-secondary font-bold text-sm">TikTok: <span className="font-normal text-muted-foreground">Fariimo diini ah</span></span>
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="text-secondary font-bold text-sm">Masjidka: <span className="font-normal text-muted-foreground">Muxaadarooyin joogto ah</span></span>
                   </div>
                </div>
              </div>

              {/* Masjid Card */}
              <div className="bg-background rounded-xl border p-8 shadow-sm space-y-4">
                 <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-white mb-6">
                   <MapPin className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold font-serif">Masjidka Dhayba</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Sheekh Cabdifataax wuxuu inta badan muxaadarooyinka iyo duruusta ka jeediyaa Masjidka Dhayba, halkaas oo uu dad badan ku wacyigeliyo.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

function SkillCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="bg-muted/30 rounded-xl p-6 border transition-colors hover:bg-muted/50">
      <div className="text-secondary mb-4">
        <Icon className="h-8 w-8" />
      </div>
      <h3 className="font-bold text-lg mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}

function ListItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3 text-sm text-muted-foreground">
      <span className="text-secondary mt-1">•</span>
      {text}
    </li>
  )
}

function BookListItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 text-muted-foreground">
      <Book className="h-5 w-5 text-secondary shrink-0" />
      <span className="text-lg">{text}</span>
    </div>
  )
}

function PeopleListItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 text-muted-foreground">
      <Users2 className="h-5 w-5 text-secondary shrink-0" />
      <span className="text-lg">{text}</span>
    </div>
  )
}

