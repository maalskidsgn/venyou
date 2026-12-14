// Zentrale Inhalte für Startseite: Hero-Videos und Impressions-Slider (Fotos + Videos).
// Dateien liegen in public/content/ (hero/, videos/, fotos/).
// Neues Foto: WebP (lange Kante 1800 px) nach public/content/fotos/ legen und unten eintragen (w/h = Pixelmaße).
// Reihenfolge der Liste = Reihenfolge im Slider.

export type Media =
  | { type: "image"; src: string; w: number; h: number }
  | { type: "video"; src: string; poster: string; w: number; h: number; title: string; venue: string };

// Hero (Landingpage)
// Handy: Videos und Fotos im Wechsel (Reihenfolge wie unten), weiche Überblendung, Fotos mit Rauszoom-Effekt.
// poster = Standbild, falls der Browser das Video nicht automatisch startet.
export type HeroItem =
  | { type: "image"; src: string; position?: string }
  | { type: "video"; src: string; poster: string; ms?: number }; // ms = Anzeigedauer (sonst 6 s)

// Die ersten beiden (Aftermovie Velo, Atoukolu) laufen immer zuerst, ihre Reihenfolge ist bei jedem Besuch zufällig.
export const hero: HeroItem[] = [
  { type: "video", src: "/content/hero/hero-aftermovie-velo.mp4", poster: "/content/hero/hero-aftermovie-velo.webp", ms: 9000 },
  { type: "video", src: "/content/hero/hero-atoukolu.mp4", poster: "/content/hero/hero-atoukolu.webp" },
  { type: "image", src: "/content/fotos/venyouhotelvelo-54.webp" },
  { type: "video", src: "/content/hero/hero-crowd-hands.mp4", poster: "/content/hero/hero-crowd-hands.webp" },
  { type: "image", src: "/content/fotos/venyouhotelvelo-47.webp" },
];

// Desktop-Hero: Fotostreifen nebeneinander, das Foto unter der Maus wird fließend breit (dunkle Fotos, ähnliches Grading).
const f = (name: string) => `/content/fotos/${name}.webp`;
// Bei jedem Besuch neu gemischt: 9 Fotos aus "crowd" + höchstens 1 Foto mit Tanju.
export const heroDesktopPool = {
  crowd: ["de6a9710", "de6a9711", "de6a9813", "venyouhotelvelo-103", "venyouhotelvelo-104", "venyouhotelvelo-13",
    "venyouhotelvelo-15", "venyouhotelvelo-16", "venyouhotelvelo-46", "venyouhotelvelo-47", "venyouhotelvelo-54",
    "venyouhotelvelo-69", "venyouhotelvelo-77", "venyouhotelvelo-80", "venyouhotelvelo-82", "venyouhotelvelo-84",
    "venyouhotelvelo-85", "venyouhotelvelo-86", "venyouhotelvelo-87", "venyouhotelvelo-88", "venyouhotelvelo-92",
    "venyouhotelvelo-96", "venyouhotelvelo-97", "venyouhotelvelo-98"].map(f),
  tanju: ["tanju-flashy-look-2", "tanju-flashy-look-3", "tanju-prst-2-bw-ausschnitt", "venyou-community-event",
    "venyouhotelvelo-89", "venyouhotelvelo-90", "venyouhotelvelo-91", "de6a9575", "de6a9604"].map(f),
};

// Archiv: bisherige VENYOU-Events mit Plakat. Neues Event oben ergänzen.
export type ArchiveEvent = { date: string; title: string; venue: string; city: string; poster: string };
export const archive: ArchiveEvent[] = [
  { date: "24.07.2026", title: "W2 Club", venue: "W2 Club", city: "Münster", poster: "/content/archive/2026-07-24-w2-muenster.webp" },
  { date: "18.07.2026", title: "Open Air am Donaukanal #2", venue: "Donaukanal", city: "Vienna", poster: "/content/archive/2026-07-18-donaukanal.webp" },
  { date: "06.06.2026", title: "Open Air am Donaukanal", venue: "Donaukanal", city: "Vienna", poster: "/content/archive/2026-06-06-donaukanal.webp" },
  { date: "23.05.2026", title: "Launch · Hotel Velo", venue: "Hotel Velo", city: "Quakenbrück", poster: "/content/archive/2026-05-23-hotel-velo.webp" },
];

// Prior Venues: beim Drüberfahren erscheint das Foto am Mauszeiger.
export type Venue = { name: string; city: string; photo: string };
export const priorVenues: Venue[] = [
  { name: "Hotel Velo", city: "Quakenbrück", photo: f("venyouhotelvelo-84") },
  { name: "PRST Club", city: "Vienna", photo: f("tanju-prst-2-bw") },
  { name: "Donaukanal", city: "Vienna", photo: f("de6a9665") },
  { name: "W2 Club", city: "Münster", photo: "/content/archive/2026-07-24-w2-muenster.webp" },
];

// Impressions: Kapitel mit Fotos im gleichen Look, Videos getrennt unter "Reels".
// Reihenfolge der Kapitel = Reihenfolge der Tabs, Reihenfolge der Einträge = Reihenfolge in der Galerie.
export type Chapter = { id: string; label: string; items: Media[] };

export const impressionChapters: Chapter[] = [
  {
    id: "open-air",
    label: "Open Air",
    items: [
      { type: "image", src: "/content/fotos/de6a9665.webp", w: 1800, h: 1200 },
      { type: "image", src: "/content/fotos/de6a9711.webp", w: 1200, h: 1800 },
      { type: "image", src: "/content/fotos/de6a9710.webp", w: 1200, h: 1800 },
      { type: "image", src: "/content/fotos/de6a9813.webp", w: 1200, h: 1800 },
      { type: "image", src: "/content/fotos/de6a9575.webp", w: 1200, h: 1800 },
      { type: "image", src: "/content/fotos/de6a9604.webp", w: 1200, h: 1800 },
    ],
  },
  {
    id: "dancefloor",
    label: "Dancefloor",
    items: [
      { type: "image", src: "/content/fotos/venyouhotelvelo-97.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-96.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-85.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-84.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-104.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-88.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-92.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-86.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-87.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-98.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-103.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-82.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-47.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-77.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-69.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-46.webp", w: 1440, h: 1800 },
    ],
  },
  {
    id: "decks",
    label: "Behind the Decks",
    items: [
      { type: "image", src: "/content/fotos/venyouhotelvelo-91.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-90.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-89.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-80.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-54.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-15.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-13.webp", w: 1440, h: 1800 },
      { type: "image", src: "/content/fotos/venyouhotelvelo-16.webp", w: 1440, h: 1800 },
    ],
  },
  {
    id: "after-dark",
    label: "After Dark",
    items: [
      { type: "image", src: "/content/fotos/tanju-flashy-look-3.webp", w: 922, h: 1152 },
      { type: "image", src: "/content/fotos/tanju-prst-2-bw.webp", w: 1800, h: 1005 },
      { type: "image", src: "/content/fotos/tanju-flashy-look-2.webp", w: 921, h: 1152 },
      { type: "image", src: "/content/fotos/venyou-community-event.webp", w: 1440, h: 1800 },
    ],
  },
  {
    id: "reels",
    label: "Reels",
    items: [
      { type: "video", src: "/content/videos/clip-06.mp4", poster: "/content/videos/clip-06.webp", w: 540, h: 960, title: "Move Me", venue: "PRST" },
      { type: "video", src: "/content/videos/clip-11.mp4", poster: "/content/videos/clip-11.webp", w: 540, h: 960, title: "Toro · B2B Romanic", venue: "PRST" },
      { type: "video", src: "/content/videos/clip-14.mp4", poster: "/content/videos/clip-14.webp", w: 540, h: 960, title: "Allein Allein III", venue: "VENYOU" },
      { type: "video", src: "/content/videos/clip-08.mp4", poster: "/content/videos/clip-08.webp", w: 540, h: 960, title: "Take A Little Trip", venue: "VENYOU" },
      { type: "video", src: "/content/videos/clip-09.mp4", poster: "/content/videos/clip-09.webp", w: 540, h: 960, title: "Terrace", venue: "PRST" },
      { type: "video", src: "/content/videos/clip-10.mp4", poster: "/content/videos/clip-10.webp", w: 540, h: 960, title: "The Way You Are · B2B Mike Slemp", venue: "PRST" },
      { type: "video", src: "/content/videos/clip-05.mp4", poster: "/content/videos/clip-05.webp", w: 540, h: 960, title: "ID", venue: "VENYOU" },
      { type: "video", src: "/content/videos/clip-07.mp4", poster: "/content/videos/clip-07.webp", w: 540, h: 960, title: "On A Wave", venue: "VENYOU" },
      { type: "video", src: "/content/videos/clip-15.mp4", poster: "/content/videos/clip-15.webp", w: 540, h: 960, title: "Free Your Mind", venue: "VENYOU" },
      { type: "video", src: "/content/videos/clip-03.mp4", poster: "/content/videos/clip-03.webp", w: 540, h: 960, title: "Amazon", venue: "PRST" },
      { type: "video", src: "/content/videos/clip-02.mp4", poster: "/content/videos/clip-02.webp", w: 540, h: 960, title: "Allein Allein", venue: "VENYOU" },
      { type: "video", src: "/content/videos/clip-04.mp4", poster: "/content/videos/clip-04.webp", w: 540, h: 960, title: "Atoukolu", venue: "PRST" },
    ],
  },
];
