import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Video Blog",
  description:
    "Watch RL Spencer Roofing in action — roofing projects and solar solutions from Southwest Florida's trusted roofer since 2006.",
  alternates: { canonical: "/video-blog" },
};

const videos = [
  {
    id: "V1b2q67WxJI",
    title: "RL Spencer Roofing in Action",
    description:
      "Watch our licensed crew at work — real roofs, real results, right here in Southwest Florida.",
  },
  {
    id: "j5NJTgbxHOE",
    title: "RL Spencer Solar Solutions",
    description:
      "Pair a new roof with our window solar system built for Florida's sun and storms. RL Spencer designs and installs solar solutions that lower your energy bills, add value to your home, and are engineered to hold up to hurricane-force winds — all backed by the same trusted craftsmanship as our roofing work.",
  },
  {
    id: "KTqbqtVVNZE",
    title: "Roof Protection",
    description:
      "A closer look at how RL Spencer Roofing protects your home, from quality materials to expert installation built for Southwest Florida's weather.",
  },
];

export default function VideoBlogPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative h-52 md:h-64 overflow-hidden">
        <Image
          src="/images/blogs.jpg"
          alt="RL Spencer Roofing Video Blog"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#1a2e4a]/75" />
        <div className="absolute inset-0 flex flex-col justify-end max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <nav className="text-sm text-white/60 mb-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Video Blog</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Video Blog</h1>
          <p className="text-white/80 mt-1">See RL Spencer Roofing in action</p>
        </div>
      </div>

      {/* Video Grid */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 max-w-3xl mx-auto">
            {videos.map((video) => (
              <div
                key={video.id}
                className="w-full sm:w-[calc(50%-1rem)] bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 p-6 flex flex-col items-center"
              >
                <div
                  className="w-full max-w-[320px] rounded-2xl overflow-hidden shadow-2xl mb-5"
                  style={{ aspectRatio: "9/16" }}
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
                <h2 className="text-lg font-bold text-[#1a2e4a] mb-2 text-center">{video.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed text-center">{video.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
