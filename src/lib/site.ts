// Zentrale Links. Hier ändern, dann greift es überall (Navigation, Footer, Sections).
export const site = {
  newsletterUrl: "https://te7fa405e.emailsys2a.net/223/2886/5a3760bfe9/subscribe/form.html",
  instagram: "https://www.instagram.com/venyou.ofc/",
  soundcloud: "https://soundcloud.com/venyou-815884124",
  spotifyPlaylist: "https://open.spotify.com/playlist/6tZ8SpKYhGRycVMKHpfXmu",
  // Embed-Adresse derselben Playlist (für den Player auf der Startseite)
  spotifyEmbed: "https://open.spotify.com/embed/playlist/6tZ8SpKYhGRycVMKHpfXmu?utm_source=generator&theme=0",
  whatsappCommunity: "https://chat.whatsapp.com/Lm22SPkocRP4524cLH8hZj?mode=gi_t",
  booking: "booking@venyou-event.com",
  contactEmail: "office@venyou-event.com", // Kontakt-Section + Handy-Menü
};

// Hintergrundmusik (Schalter unten links). Nur Tracks, für die die Rechte vorliegen (eigene Produktionen / Freigabe).
// Mehrere Einträge = Weiter-Taste erscheint, Tracks laufen nacheinander. Dateien: public/audio/
// start/end = Ausschnitt in Sekunden: weich einblenden ab start, kurz vor end ausblenden, dann wieder ab start.
export const tracks: { src: string; artist: string; title: string; start?: number; end?: number }[] = [
  // läuft von Anfang an, ab 3:47 (227 s) weich aus bis 3:52, dann weich wieder von vorne
  { src: "/audio/tanju-let-the-beat-v2.mp3", artist: "TANJU", title: "Let The Beat (Tanju Edit)", start: 0, end: 232 },
];

// LINE-UP 2026: Namen für den Laufband-Ticker auf der Startseite.
export const lineup2026 = [
  "TANJU", "KUSSI", "TECHNO-TOBI", "ROMANIC", "VALI THUN", "MIKE SLEMP", "JULI AUGUST", "FRANK RIVER", "JONAS WEHNER",
];
