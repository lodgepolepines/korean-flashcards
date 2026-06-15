import SpotifySongs from "./components/SpotifySongs";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden py-16 sm:py-24">
      {/* floating pastel blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float absolute left-[8%] top-[12%] h-40 w-40 rounded-full bg-pink-200/50 blur-2xl" />
        <div className="animate-float-slow absolute right-[10%] top-[20%] h-52 w-52 rounded-full bg-purple-200/50 blur-2xl" />
        <div className="animate-float absolute bottom-[10%] left-[20%] h-44 w-44 rounded-full bg-sky-200/50 blur-2xl" />
      </div>

      {/* twinkling sparkles */}
      <div className="pointer-events-none absolute inset-0 -z-10 text-2xl">
        <span className="animate-twinkle absolute left-[15%] top-[30%]">✦</span>
        <span className="animate-twinkle absolute right-[18%] top-[40%] [animation-delay:1s]">
          ⋆
        </span>
        <span className="animate-twinkle absolute left-[40%] top-[8%] [animation-delay:1.5s]">
          ˚
        </span>
        <span className="animate-twinkle absolute right-[30%] bottom-[18%] [animation-delay:0.5s]">
          ✦
        </span>
      </div>

      {/* hero */}
      <header className="mx-auto mb-16 max-w-2xl px-6 text-center">
        <div className="animate-float mb-4 text-6xl">🐰</div>
        <h1 className="bg-gradient-to-r from-pink-400 via-purple-400 to-sky-400 bg-clip-text text-4xl font-bold text-transparent sm:text-6xl">
          meek warrior
        </h1>
        <p className="mt-4 text-lg text-purple-500/90">
          ⋆｡˚ welcome to my soft little corner of the internet ˚｡⋆
        </p>
      </header>

      <SpotifySongs />

      <footer className="mt-20 text-center text-sm text-purple-400/70">
        made with ♡ · meekwarrior.com
      </footer>
    </main>
  );
}
