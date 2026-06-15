import recentlyPlayed from "../data/recentlyPlayed.json";

type Track = {
  name: string;
  artist: string;
  album: string;
  albumArt: string;
  url: string;
  playedAt: string;
};

const cardTilts = ["-rotate-2", "rotate-1", "-rotate-1"];

function timeAgo(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const diffMs = Date.now() - then;
  const mins = Math.round(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.round(hours / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

export default function SpotifySongs() {
  const tracks = recentlyPlayed.tracks as Track[];
  const isPlaceholder = recentlyPlayed.isPlaceholder;

  return (
    <section className="w-full max-w-3xl mx-auto px-4">
      <h2 className="text-center text-2xl sm:text-3xl font-semibold text-purple-500 mb-2 flex items-center justify-center gap-2">
        <span className="animate-spin-slow text-2xl">💿</span>
        on repeat lately
      </h2>
      <p className="text-center text-purple-400/80 text-sm mb-8">
        my three most recently played songs ♡
      </p>

      <div className="grid gap-5 sm:grid-cols-1">
        {tracks.map((track, i) => (
          <a
            key={`${track.name}-${i}`}
            href={track.url || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center gap-4 rounded-3xl bg-white/70 backdrop-blur-sm p-4 shadow-[0_8px_30px_rgba(236,153,205,0.18)] ring-1 ring-pink-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(187,153,236,0.28)] hover:bg-white/90 animate-rise ${cardTilts[i % cardTilts.length]} hover:rotate-0`}
            style={{ animationDelay: `${i * 120}ms` }}
          >
            <div className="relative shrink-0">
              {track.albumArt ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={track.albumArt}
                  alt={`${track.album} cover`}
                  className="h-20 w-20 rounded-2xl object-cover shadow-sm"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-200 via-purple-200 to-sky-200 text-3xl">
                  🎵
                </div>
              )}
              <span className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#1DB954] text-white text-sm shadow-md transition-transform group-hover:scale-110">
                ♪
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-lg font-semibold text-purple-700">
                {track.name}
              </p>
              <p className="truncate text-purple-500/90">{track.artist}</p>
              <p className="truncate text-xs text-purple-400/70">
                {track.album}
                {track.playedAt ? ` · ${timeAgo(track.playedAt)}` : ""}
              </p>
            </div>

            <span className="shrink-0 text-pink-300 transition-all group-hover:translate-x-1 group-hover:text-pink-400">
              →
            </span>
          </a>
        ))}
      </div>

      {isPlaceholder && (
        <p className="mt-6 text-center text-xs text-purple-400/70">
          ✨ showing sample songs — connect Spotify to see your real ones (see
          README)
        </p>
      )}
    </section>
  );
}
