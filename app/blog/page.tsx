import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { posts } from "./posts";

export const metadata: Metadata = {
  title: "Blog | RL Spencer Roofing",
  description:
    "Tips, guides, and news from RL Spencer Roofing — Southwest Florida's trusted roofing and exterior contractor since 2006.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative h-52 md:h-64 overflow-hidden">
        <Image
          src="/images/blogs.jpg"
          alt="RL Spencer Roofing Blog"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#1a2e4a]/75" />
        <div className="absolute inset-0 flex flex-col justify-end max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <nav className="text-sm text-white/60 mb-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Blog</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Roofing Tips &amp; Trends</h1>
          <p className="text-white/80 mt-1">Expert advice for Southwest Florida homeowners</p>
        </div>
      </div>

      {/* Post Grid */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[#e85d04] text-xs font-semibold uppercase tracking-wider mb-2">
                    {post.date}
                  </p>
                  <h2 className="text-lg font-bold text-[#1a2e4a] mb-3 group-hover:text-[#e85d04] transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-[#e85d04] text-sm font-medium mt-4">
                    Read more
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
