import Image from "next/image";
import Link from "next/link";
import { services, type Location } from "../service-areas/locations";

interface LocationPageLayoutProps {
  location: Location;
  county?: Location;
  nearby: Location[];
  cities?: Location[];
  children?: React.ReactNode;
}

export default function LocationPageLayout({
  location,
  county,
  nearby,
  cities,
  children,
}: LocationPageLayoutProps) {
  return (
    <>
      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <Image src={location.heroImage} alt={location.heroAlt} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-[#1a2e4a]/70" />
        <div className="absolute inset-0 flex flex-col justify-end max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <nav className="text-sm text-white/60 mb-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/service-areas" className="hover:text-white transition-colors">Service Areas</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{location.name}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Roofing Services in {location.name}
          </h1>
          <p className="text-white/80 mt-1 text-lg">{location.tagline}</p>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-gray-600 text-lg leading-relaxed">{location.intro}</p>
            {county && (
              <p className="text-gray-500 mt-4">
                {location.name} is part of{" "}
                <Link href={`/service-areas/${county.slug}`} className="text-[#e85d04] font-medium hover:underline">
                  {county.name}
                </Link>
                , which we&apos;ve served since 2006.
              </p>
            )}
          </div>

          {/* Local Considerations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {location.highlights.map((item) => (
              <div key={item.title} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <div className="w-10 h-10 bg-[#e85d04]/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-[#e85d04]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-semibold text-[#1a2e4a] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Cities within a county */}
          {cities && cities.length > 0 && (
            <div className="mb-14">
              <h2 className="text-2xl font-bold text-[#1a2e4a] mb-6">Cities We Serve in {location.name}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/service-areas/${city.slug}`}
                    className="flex items-center justify-between bg-gray-50 hover:bg-orange-50 rounded-lg px-5 py-4 border border-gray-100 transition-colors group"
                  >
                    <span className="font-medium text-[#1a2e4a] group-hover:text-[#e85d04]">{city.name}</span>
                    <svg className="w-4 h-4 text-[#e85d04]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Services */}
          <div className="mb-14">
            <h2 className="text-2xl font-bold text-[#1a2e4a] mb-6">Popular Services in {location.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="flex items-center justify-between bg-gray-50 hover:bg-orange-50 rounded-lg px-5 py-4 border border-gray-100 transition-colors group"
                >
                  <span className="font-medium text-[#1a2e4a] group-hover:text-[#e85d04]">{service.title}</span>
                  <svg className="w-4 h-4 text-[#e85d04]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          {/* Nearby areas */}
          {nearby.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-[#1a2e4a] mb-6">Areas Near {location.name}</h2>
              <div className="flex flex-wrap gap-3">
                {nearby.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/service-areas/${area.slug}`}
                    className="inline-flex items-center bg-gray-50 hover:bg-orange-50 hover:text-[#e85d04] text-gray-700 rounded-full px-5 py-2.5 text-sm font-medium border border-gray-100 transition-colors"
                  >
                    {area.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {children}
        </div>
      </section>

      {/* Callout CTA */}
      <section className="py-14 bg-[#1a2e4a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">
            Ready for a Free Estimate in {location.name}?
          </h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            Contact RL Spencer Roofing today. Licensed, insured, and backed by a 10-Year Workmanship Warranty.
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
