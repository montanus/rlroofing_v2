import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { locations, getCountyCities } from "./locations";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "RL Spencer Roofing serves Manatee, Sarasota, and Pinellas counties, Florida — including Bradenton, Sarasota, Parrish, Palmetto, Ellenton, Lakewood Ranch, Venice, Osprey, North Port, Englewood, St. Petersburg, and Ruskin.",
  alternates: { canonical: "/service-areas" },
};

const counties = locations.filter((location) => location.type === "county");
const unaffiliatedCities = locations.filter(
  (location) => location.type === "city" && !location.countySlug
);

export default function ServiceAreasPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src="/images/slider-1-slide-1-1770x742.jpg"
          alt="RL Spencer Roofing service areas in Southwest Florida"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#1a2e4a]/70" />
        <div className="absolute inset-0 flex flex-col justify-end max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <nav className="text-sm text-white/60 mb-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Service Areas</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Service Areas</h1>
          <p className="text-white/80 mt-1 text-lg">
            Serving Manatee, Sarasota, and Pinellas counties since 2006
          </p>
        </div>
      </div>

      {/* Counties */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-gray-600 text-lg leading-relaxed">
              RL Spencer Roofing is a licensed roofer and specialty structure contractor serving
              Southwest Florida. Find your city below for local roofing considerations, or browse
              by county.
            </p>
          </div>

          {counties.map((county) => {
            const cities = getCountyCities(county.slug);
            return (
              <div key={county.slug} className="mb-14 last:mb-0">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-[#1a2e4a]">{county.name}</h2>
                  <Link
                    href={`/service-areas/${county.slug}`}
                    className="text-[#e85d04] font-medium text-sm hover:underline hidden sm:inline-flex items-center gap-1"
                  >
                    County Overview
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cities.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/service-areas/${city.slug}`}
                      className="flex items-center justify-between bg-gray-50 hover:bg-orange-50 rounded-lg px-5 py-4 border border-gray-100 transition-colors group"
                    >
                      <span className="font-medium text-[#1a2e4a] group-hover:text-[#e85d04]">
                        {city.name}
                      </span>
                      <svg className="w-4 h-4 text-[#e85d04]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  ))}
                </div>
                <Link
                  href={`/service-areas/${county.slug}`}
                  className="text-[#e85d04] font-medium text-sm hover:underline inline-flex sm:hidden items-center gap-1 mt-4"
                >
                  County Overview
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            );
          })}

          {unaffiliatedCities.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-[#1a2e4a] mb-6">Also Serving</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {unaffiliatedCities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/service-areas/${city.slug}`}
                    className="flex items-center justify-between bg-gray-50 hover:bg-orange-50 rounded-lg px-5 py-4 border border-gray-100 transition-colors group"
                  >
                    <span className="font-medium text-[#1a2e4a] group-hover:text-[#e85d04]">
                      {city.name}
                    </span>
                    <svg className="w-4 h-4 text-[#e85d04]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Callout CTA */}
      <section className="py-14 bg-[#1a2e4a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Don&apos;t See Your Area Listed?</h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            We may still serve your neighborhood. Reach out and we&apos;ll let you know.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#e85d04] hover:bg-[#c44e03] text-white px-8 py-4 rounded-full font-semibold transition-colors"
            >
              Get Free Estimate
            </Link>
            <a
              href="tel:9412678444"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-full font-semibold transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              (941) 267-8444
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
