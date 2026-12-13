import { site } from "@/lib/site";

// Spotify-Webplayer, wird direkt eingebunden (lädt, sobald man in die Nähe der Section scrollt).
// Playlist ändern: src/lib/site.ts (spotifyEmbed).
export default function SpotifyPlayer() {
  return (
    // Eckig wie die Marke: Spotifys eigene Rundung (12 px) wird außen abgeschnitten
    <div className="relative h-[380px] w-full overflow-hidden md:h-[452px]" style={{ borderRadius: "var(--radius)" }}>
      <iframe src={site.spotifyEmbed} title="VENYOU Playlist auf Spotify"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"
        className="absolute border-0" style={{ top: -12, left: -12, width: "calc(100% + 24px)", height: "calc(100% + 24px)" }} />
    </div>
  );
}
