export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  audioUrl?: string;
  videoUrl?: string;
  audioDownloadUrl?: string;
  videoDownloadUrl?: string;
}

export interface Book {
  id: string;
  slug: string;
  title: string;
  description: string;
  author: string;
  category: string;
  subCategory: string; // This corresponds to the book slug in the menu
  image: string;
  icon: string;
  lessons: Lesson[];
}

export const KUTUB_DATA: Book[] = [
  // FIQHI
  {
    id: "f1",
    slug: "fiqh-al-sunnah",
    title: "Fiqh al-Sunnah",
    description: "Clear fiqh based on Qur’an & Sunnah. This book covers all aspects of worship and transactions in a simplified manner.",
    author: "Abdifatah Shimbirow",
    category: "fiqhi",
    subCategory: "fiqh-al-sunnah",
    image: "/images/kutub/fiqh-al-sunnah.png",
    icon: "book",
    lessons: [
      { 
        id: "FL1", 
        title: "Kitaabka Daahirada", 
        subtitle: "Casharka 1", 
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", 
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", 
        audioDownloadUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        videoDownloadUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" 
      },
      { 
        id: "FL2", 
        title: "Kitaabka Salaadda", 
        subtitle: "Casharka 2", 
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", 
        audioDownloadUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" 
      },
    ]
  },
  {
    id: "f2",
    slug: "al-umm",
    title: "Al-Umm",
    description: "Foundations of Shafi‘i fiqh. The masterpiece of Imam al-Shafi‘i explaining the legal framework of the school.",
    author: "Abdifatah Shimbirow",
    category: "fiqhi",
    subCategory: "al-umm",
    image: "/images/kutub/fiqh-2.jpg",
    icon: "book",
    lessons: [
      { id: "AL1", title: "Hordhaca Kitaabka", subtitle: "Casharka 1", audioUrl: "#", audioDownloadUrl: "#" },
    ]
  },

  // SIIRO
  {
    id: "s1",
    slug: "raheeq",
    title: "Ar-Raheeq al-Makhtum",
    description: "Award-winning, very accessible biography of the Prophet Muhammad (SCW). Highly recommended for beginners and students alike.",
    author: "Abdifatah Shimbirow",
    category: "siiro",
    subCategory: "raheeq",
    image: "/images/kutub/siiro-1.jpg",
    icon: "book",
    lessons: [
      { id: "RL1", title: "Xaaladdii Carabta", subtitle: "Casharka 1", audioUrl: "#", videoUrl: "#", audioDownloadUrl: "#", videoDownloadUrl: "#" },
      { id: "RL2", title: "Dhalashadii Nabiga", subtitle: "Casharka 2", audioUrl: "#", videoUrl: "#", audioDownloadUrl: "#", videoDownloadUrl: "#" },
    ]
  },
  {
    id: "s2",
    slug: "zad-al-maad",
    title: "Zad al-Ma'ad",
    description: "Seerah combined with fiqh lessons. Imam Ibn al-Qayyim provides deep insights into the Prophet's guidance for all walks of life.",
    author: "Abdifatah Shimbirow",
    category: "siiro",
    subCategory: "zad-al-maad",
    image: "/images/kutub/siiro-2.jpg",
    icon: "book",
    lessons: [
      { id: "ZL1", title: "Hanuyinka Nabiga (SCW)", subtitle: "Casharka 1", audioUrl: "#", audioDownloadUrl: "#" },
    ]
  },

  // HADITH
  {
    id: "h1",
    slug: "bukhari",
    title: "Sahih al-Bukhari",
    description: "Building the foundations of Hadith sciences through the study of the most authentic book after the Qur'an.",
    author: "Abdifatah Shimbirow",
    category: "axaadiith",
    subCategory: "bukhari",
    image: "/images/kutub/hadith-1.jpg",
    icon: "book",
    lessons: [
      { id: "BL1", title: "Kitaabka Waxyiga", subtitle: "Casharka 1", audioUrl: "#", videoUrl: "#", audioDownloadUrl: "#", videoDownloadUrl: "#" },
      { id: "BL2", title: "Kitaabka Iimanka", subtitle: "Casharka 2", audioUrl: "#", audioDownloadUrl: "#" },
    ]
  },
  {
    id: "h2",
    slug: "riyad",
    title: "Riyad as-Salihin",
    description: "Practical hadith for daily life. A collection of verses and hadiths regarding character and conduct.",
    author: "Abdifatah Shimbirow",
    category: "axaadiith",
    subCategory: "riyad",
    image: "/images/kutub/hadith-2.jpg",
    icon: "book",
    lessons: [
      { id: "RYL1", title: "Al-Ikhlaas", subtitle: "Casharka 1", audioUrl: "#", audioDownloadUrl: "#" },
    ]
  },

  // AQEEDAH
  {
    id: "a1",
    slug: "tawhid",
    title: "Kitab at-Tawhid",
    description: "Pure Tawheed. Focusing on the oneness of Allah and the rejection of shirk in all its forms.",
    author: "Abdifatah Shimbirow",
    category: "caqiido",
    subCategory: "tawhid",
    image: "/images/kutub/caqiido-1.jpg",
    icon: "shield",
    lessons: [
      { id: "TL1", title: "Aqbalka Tawxiidka", subtitle: "Casharka 1", audioUrl: "#", videoUrl: "#", audioDownloadUrl: "#", videoDownloadUrl: "#" },
    ]
  },
  {
    id: "a2",
    slug: "wasitiyyah",
    title: "Al-Wasitiyyah",
    description: "Balanced aqeedah of Ahl al-Sunnah wal-Jama‘ah as codified by Shaykh al-Islam Ibn Taymiyyah.",
    author: "Abdifatah Shimbirow",
    category: "caqiido",
    subCategory: "wasitiyyah",
    image: "/images/kutub/caqiido-2.jpg",
    icon: "shield",
    lessons: [
      { id: "WL1", title: "Sifaadka Alle", subtitle: "Casharka 1", audioUrl: "#", audioDownloadUrl: "#" },
    ]
  }
];

export const KUTUB_CATEGORIES = [
  {
    id: "fiqhi",
    label: "Fiqhi",
    subCategories: [
      { label: "Fiqh al-Sunnah", slug: "fiqh-al-sunnah" },
      { label: "Al-Mughni", slug: "al-mughni" },
      { label: "Bidayat al-Mujtahid", slug: "bidayat-al-mujtahid" },
      { label: "Al-Umm", slug: "al-umm" },
      { label: "Mukhtasar al-Quduri", slug: "mukhtasar-al-quduri" },
    ]
  },
  {
    id: "siiro",
    label: "Siiro",
    subCategories: [
      { label: "Ar-Raheeq al-Makhtum", slug: "raheeq" },
      { label: "Sirat Ibn Hisham", slug: "ibn-hisham" },
      { label: "Zad al-Ma'ad", slug: "zad-al-maad" },
      { label: "Muhammad: His Life", slug: "muhammad-life" },
      { label: "Fiqh al-Seerah", slug: "fiqh-al-seerah" },
    ]
  },
  {
    id: "axaadiith",
    label: "Axaadiith",
    subCategories: [
      { label: "Sahih al-Bukhari", slug: "bukhari" },
      { label: "Sahih Muslim", slug: "muslim" },
      { label: "Sunan Abu Dawood", slug: "abu-dawood" },
      { label: "Jami' at-Tirmidhi", slug: "tirmidhi" },
      { label: "Riyad as-Salihin", slug: "riyad" },
    ]
  },
  {
    id: "caqiido",
    label: "Caqiido",
    subCategories: [
      { label: "Al-Aqidah al-Tahawiyyah", slug: "tahawiyyah" },
      { label: "Kitab at-Tawhid", slug: "tawhid" },
      { label: "Al-Wasitiyyah", slug: "wasitiyyah" },
      { label: "Sharh al-Sunnah", slug: "sharh-al-sunnah" },
      { label: "Lum'at al-I'tiqad", slug: "lumat-al-itiqad" },
    ]
  }
];
