export type Fatwa = {
  id: string;
  question: string;
  answer: string;
  videoUrl?: string;
};

export const FATWOOYIN_DATA: Fatwa[] = [
  {
    id: "r1",
    question: "Maxay tahay xukumka qofka nafsadiisa u diida in uu soomo Ramadaan?",
    answer: "Qofka nafsadiisa u diida in uu soomo bisha Ramadaan wuxuu galaayo dambi weyn, waana waajib in uu soo celiyo maalmahaas ka dib Ramadaanka. Haddii uu awoodo, waxa kale oo waajib ah in uu bixiyo kafaarad.",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    id: "r2",
    question: "Ma waxaa sax ah in la isticmaalo qadhaadh ilkaha (toothpaste) inta la soonayo?",
    answer: "Haa, waa la isticmaali karaa qadhaadhka ilkaha inta la soonayo, laakiin waxaa habboon in laga taxadaro in aan wax ka mid ah la liqin. Haddii la liqo wax ka mid ah, soonka waa uu jabayaa.",
  },
  {
    id: "s1",
    question: "Maxay tahay xukumka qofka taga salaad laakiin aan wuduu qabin?",
    answer: "Salaad aan wuduu lahayn ma ansaxayso. Waajib waxaa qofka ku ah in uu marka hore wuduo qaato ka dibna uu salaadda tukado. Haddii uu qofku og yahay in uusan wuduo qabin oo uu haddana tukado, dambi ayuu galayaa.",
  }
];
