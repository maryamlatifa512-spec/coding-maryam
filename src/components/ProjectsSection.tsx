import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const songs = [
  {
    title: "🎶 Until I Found You",
    artist: "Stephen Sanchez",
    description: "Romantis vintage vibes 💕",
    image: "/found.webp",
    color: "from-amber-300 via-orange-400 to-rose-400",
  },
  {
    title: "🌙 End of Beginning",
    artist: "Djo",
    description: "Nostalgia + deep feeling ✨",
    image: "/endof.jpg",
    color: "from-indigo-400 via-purple-400 to-pink-400",
  },
  {
    title: "💖 Amin Paling Serius",
    artist: "Sal Priadi",
    description: "Dalam & relate banget 💭",
    image: "/aminpalingserius.jpg",
    color: "from-emerald-300 via-green-400 to-teal-400",
  },
  {
    title: "🎶 Lowkey",
    artist: "NIKI",
    description: "Soft, chill, dan relatable banget 💭",
    image: "/lowkey.jpg",
    color: "from-sky-400 via-blue-400 to-indigo-500",
  },
  {
    title: "🌻 Gala Bunga Matahari",
    artist: "Sal Priadi",
    description: "Hangat tapi nyentuh 🌅",
    image: "/bungamatahari.jpg",
    color: "from-yellow-300 via-amber-400 to-orange-400",
  },
  {
    title: "💔 Amnesia",
    artist: "5 Seconds of Summer",
    description: "Throwback yang masih sakit 🥀",
    image: "/amnesia.jpg",
    color: "from-slate-400 via-gray-500 to-zinc-600",
  },
  {
    title: "🔥 Set Fire to the Rain",
    artist: "Adele",
    description: "Powerful & emosional 🎤",
    image: "/firetherain.jpg",
    color: "from-red-400 via-orange-500 to-yellow-400",
  },
];

export default function SongsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <section
      id="projects"
      className="
        relative py-24 overflow-hidden
        bg-gradient-to-b 
        from-pink-50 via-rose-50 to-white
        dark:from-[#1a0f15] dark:via-[#140a10] dark:to-[#0f0a0d]
        text-gray-900 dark:text-white
      "
    >
      {/* 🌸 BACKGROUND GLOW (SAMA KAYAK HERO) */}
      <div className="absolute inset-0 -z-10 pointer-events-none">

        {/* kiri atas */}
        <div className="absolute w-[900px] h-[900px] bg-pink-300/30 blur-[220px] top-[-300px] left-[-300px]" />

        {/* kanan bawah */}
        <div className="absolute w-[800px] h-[800px] bg-rose-400/25 blur-[200px] bottom-[-300px] right-[-300px]" />

        {/* tengah */}
        <div className="absolute w-[600px] h-[600px] bg-fuchsia-300/20 blur-[180px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      </div>

      {/* HEADER */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-5xl font-bold">
          🎧 Lagu Favoritku
        </h2>
        <p className="text-gray-500 dark:text-gray-300 mt-2">
          Playlist yang nemenin hari-hariku 💕✨
        </p>
      </div>

      {/* CAROUSEL */}
      <div className="relative max-w-6xl mx-auto px-4">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex gap-6">

            {songs.map((song, index) => (
              <div
                key={index}
                className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33%]"
              >
                <div className="
                  group p-4 rounded-2xl
                  bg-white/70 dark:bg-white/5
                  backdrop-blur-xl
                  border border-pink-200/40 dark:border-pink-400/20
                  hover:-translate-y-2 transition duration-500
                ">

                  <div className="relative">

                    <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${song.color} blur-2xl opacity-40 group-hover:opacity-80 transition`} />

                    <div className={`relative rounded-xl p-[2px] bg-gradient-to-r ${song.color}`}>
                      <div className="overflow-hidden rounded-xl aspect-[2/3] bg-black">
                        <img
                          src={song.image}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                      </div>
                    </div>

                  </div>

                  <h3 className="mt-4 font-semibold text-lg">
                    {song.title}
                  </h3>

                  <p className="text-sm text-pink-500 dark:text-pink-300">
                    {song.artist}
                  </p>

                  <p className="text-sm text-gray-500 dark:text-gray-300 mt-2">
                    {song.description}
                  </p>

                </div>
              </div>
            ))}

          </div>
        </div>

        {/* BUTTON */}
        <Button
          onClick={scrollPrev}
          className="
            absolute left-2 top-1/2 -translate-y-1/2
            bg-white/90 dark:bg-white/10
            backdrop-blur-md
            border border-pink-200/40
          "
        >
          <ChevronLeft />
        </Button>

        <Button
          onClick={scrollNext}
          className="
            absolute right-2 top-1/2 -translate-y-1/2
            bg-white/90 dark:bg-white/10
            backdrop-blur-md
            border border-pink-200/40
          "
        >
          <ChevronRight />
        </Button>

      </div>
    </section>
  );
}