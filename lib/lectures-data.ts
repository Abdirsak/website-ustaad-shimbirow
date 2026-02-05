export type Lecture = {
  id: string;
  title: string;
  description: string;
  date: string;
  duration: string;
  category: "qudbad" | "muxaadaro";
  audioUrl?: string;
  videoUrl?: string;
  pdfUrl?: string;
  downloadUrl?: string;
};

export const LECTURES_DATA: Lecture[] = [
  {
    id: "1",
    title: "Muhiimadda Salaadda",
    description: "Qudbada waxay ka hadlaysaa muhiimadda salaadda iyo sida loo ilaaliyo.",
    date: "Jimce, Jan 17, 2025",
    duration: "45 daqiio",
    category: "qudbad",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Known working video
    pdfUrl: "https://raw.githubusercontent.com/mozilla/pdf.js/ba2edeae/web/compressed.tracemonkey-pldi-09.pdf",
    downloadUrl: "true",
  },
  {
    id: "2",
    title: "Tawbada iyo Isdhaafinta",
    description: "Sida loo sameeyo tawbad iyo loo dhaafsiiyey dambiyada.",
    date: "Jimce, Jan 10, 2025",
    duration: "38 daqiio",
    category: "qudbad",
    audioUrl: "#",
    videoUrl: "https://facebook.com/watch?v=2",
    pdfUrl: "#",
    downloadUrl: "#",
  },
  {
    id: "3",
    title: "Xidhiidhka Qoyska Muslimka",
    description: "Sida loo dhiso qoys muslim ah oo ku sifoobay akhlaaqda Islaamka.",
    date: "Jimce, Jan 3, 2025",
    duration: "42 daqiio",
    category: "qudbad",
    audioUrl: "#",
    videoUrl: "https://youtube.com/watch?v=3",
    pdfUrl: "#",
    downloadUrl: "#",
  },
  {
    id: "4",
    title: "Cilmiga iyo Fadligiisa",
    description: "Muxaadaro ku saabsan faa'iidada uu leeyahay cilmiga iyo barashadiisa.",
    date: "Sabti, Jan 18, 2025",
    duration: "60 daqiio",
    category: "muxaadaro",
    audioUrl: "#",
    videoUrl: "https://youtube.com/watch?v=4",
    pdfUrl: "#",
    downloadUrl: "#",
  }
];
