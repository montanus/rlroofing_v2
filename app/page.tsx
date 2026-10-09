import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import VideoCarousel from "./components/VideoCarousel";

export const metadata: Metadata = {
  title: "RL Spencer Roofing | Southwest Florida's Trusted Roofer",
  description:
    "Florida Licensed Roofer and Specialty Structure Contractor serving Southwest Florida. 20+ years of nationwide experience, now local to SWFL. Expert roof repair, replacement, lanai, storm shutters & more. Call (941) 267-8444.",
  alternates: { canonical: "/" },
};

const services = [
  {
    title: "Roof Repair",
    description:
      "Fast, reliable repairs for all roofing systems. From storm damage to leaks, we fix it right the first time.",
    image: "/images/roof-repair.jpeg",
    href: "/services/roof-repair",
  },
  {
    title: "Roof Replacement",
    description:
      "Complete roof replacements using shingles, tile, and metal systems built to withstand Florida's climate.",
    image: "/images/roofing.png",
    href: "/services/roof-replacement",
  },
  {
    title: "Lanai & Screen Enclosures",
    description:
      "Custom lanai construction and professional screen repair to enhance your outdoor living space.",
    image: "/images/screen-patio1.jpg",
    href: "/services/lanai",
  },
  {
    title: "Storm Shutters",
    description:
      "Professional storm shutter installation to protect your home from Florida hurricanes and high winds.",
    image: "/images/shutters.jpeg",
    href: "/services/shutters",
  },
  {
    title: "Carports",
    description:
      "Customizable carport designs that complement your property while delivering durability.",
    image: "/images/carports.png",
    href: "/services/carports",
  },
  {
    title: "Gutters & Siding",
    description:
      "Complete exterior solutions including gutter systems and siding built for Florida's weather.",
    image: "/images/gutters.png",
    href: "/services/gutters",
  },
  {
    title: "Screening",
    description:
      "Solar and insect screening for lanais, pool cages, and porches, installed with premium Phifer materials.",
    image: "/images/screens.jpg",
    href: "/services/screening",
  },
  {
    title: "Post-Hurricane Inspection",
    description:
      "Pre-register before hurricane season and guarantee priority scheduling for a post-storm roof inspection.",
    image: "/images/inspections.jpg",
    href: "/services/hurricane-inspection",
  },
];

const testimonials = [
  {
    name: "Karen Reilly",
    avatar: "/images/user-16-100x100.jpg",
    text: "One of their employees was in the area and came out that day to assess the work. Everything went as I was told — we were so grateful for the prompt service and will definitely use them again!",
  },
  {
    name: "Craig Stephany",
    avatar: "/images/user-17-100x100.jpg",
    text: "This company is top notch and very professional! They stepped up and helped a missionary needing gutter repair. These guys did an amazing job and went above and beyond!",
  },
  {
    name: "Debbie Ward",
    avatar: "/images/user-18-100x100.jpg",
    text: "My dad's roof started leaking after a bad storm. I called RL Spencer and they came out right away. My dad — who built houses for decades — said it was a perfect job!!",
  },
];

const stats = [
  { value: "20+", label: "Years of Experience" },
  { value: "1,000+", label: "Roofs Installed" },
  { value: "5", label: "States Served" },
  { value: "$10M+", label: "In Projects Completed" },
];

const whyUs = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Licensed & Insured",
    description: "Fully licensed Florida contractor with CCC1333382 and SCC131153192 certifications.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: "Family Owned",
    description: "Locally owned and operated since 2006 — we treat your home like our own.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Fast Response",
    description: "Emergency repairs available. We respond quickly when you need us most.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    title: "10-Year Warranty",
    description: "Every job is backed by our 10-Year Workmanship Warranty for your peace of mind.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[580px] md:min-h-[680px] flex items-center">
        <Image
          src="/images/slider-1-slide-1-1770x742.jpg"
          alt="RL Spencer Roofing - Expert Roofing Services in Southwest Florida"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1e30]/85 via-[#0f1e30]/60 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: text content */}
            <div>
              <span className="inline-block bg-[#e85d04] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                20+ Years Nationwide Experience
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Expert Roofing &{" "}
                <span className="text-[#ff7c2a]">Exterior Services</span>
              </h1>
              <p className="text-lg md:text-xl text-white/85 mb-8 leading-relaxed">
                Florida Licensed Contractor specializing in roofing, lanai construction,
                storm shutters, screen enclosures, and more. Trusted by thousands of
                homeowners across Southwest Florida.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-[#e85d04] hover:bg-[#c44e03] text-white px-8 py-4 rounded-full font-semibold text-base transition-colors shadow-lg"
                >
                  Get a Free Estimate
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <a
                  href="tel:9412678444"
                  className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-base transition-colors backdrop-blur-sm"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  (941) 267-8444
                </a>
              </div>
              {/* Trust badges */}
              <div className="mt-8 flex flex-wrap gap-4">
                {["Senior Discount", "Veterans Discount", "Free Estimates", "Licensed & Insured"].map((badge) => (
                  <span key={badge} className="flex items-center gap-1.5 text-white/80 text-sm">
                    <svg className="w-4 h-4 text-[#e85d04]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: video carousel */}
            <div className="flex justify-center">
              <VideoCarousel
                videos={[
                  { id: "KTqbqtVVNZE", title: "Roof Protection" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#e85d04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-bold text-white">{stat.value}</p>
                <p className="text-white/85 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Solar Solutions */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center order-1 lg:order-none">
              <div className="w-full max-w-[320px] rounded-2xl overflow-hidden shadow-2xl" style={{ aspectRatio: "9/16" }}>
                <iframe
                      src="https://www.youtube.com/embed/j5NJTgbxHOE"
                  title="RL Spencer Solar Solutions"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>
            <div>
              <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">Go Solar</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e4a] mt-2 mb-6">
                Cool your home with our Solar Solutions             </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Pair a new roof with our window solar system built for Florida&apos;s sun and storms.
                RL Spencer designs and installs solar solutions that lower your energy
                bills, add value to your home, and are engineered to hold up to hurricane-force
                winds &mdash; all backed by the same trusted craftsmanship as our roofing work.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-[#e85d04] hover:bg-[#c44e03] text-white px-8 py-4 rounded-full font-semibold text-base transition-colors shadow-lg"
                >
                  Get a Free Solar Estimate
                </Link>
                <a
                  href="tel:9412678444"
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#e85d04] text-[#e85d04] hover:bg-[#e85d04] hover:text-white px-8 py-4 rounded-full font-semibold text-base transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  (941) 267-8444
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">What We Do</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e4a] mt-2 mb-4">
              Roofing &amp; Exterior Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Your one-stop contractor for all exterior needs in Southwest Florida.
              Quality materials, skilled craftsmen, and a warranty you can count on.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-[#1a2e4a] mb-2 group-hover:text-[#e85d04] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                  <span className="inline-flex items-center gap-1 text-[#e85d04] text-sm font-medium mt-3">
                    Learn more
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

      {/* Why Choose Us */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">Why Choose RL Spencer</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e4a] mt-2 mb-6">
                Southwest Florida&apos;s Trusted Roofing Experts
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                With over 20 years of nationwide roofing experience, RL Spencer Roofing
                brought that expertise to Southwest Florida 4 years ago. We&apos;re a family-owned
                company that takes pride in every project — from a single repair to a full
                exterior renovation.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {whyUs.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#e85d04]/10 rounded-xl flex items-center justify-center text-[#e85d04]">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1a2e4a] mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-[#1a2e4a] hover:bg-[#243d5e] text-white px-6 py-3 rounded-full font-medium text-sm transition-colors"
                >
                  About Us
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border-2 border-[#e85d04] text-[#e85d04] hover:bg-[#e85d04] hover:text-white px-6 py-3 rounded-full font-medium text-sm transition-colors"
                >
                  Get Free Estimate
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/about-1-519x564.jpg"
                  alt="RL Spencer Roofing team at work"
                  width={519}
                  height={564}
                  className="w-full object-cover"
                />
              </div>
              {/* Badge overlay */}
              <div className="absolute -bottom-4 -left-4 bg-[#e85d04] text-white rounded-2xl p-5 shadow-lg">
                <p className="text-4xl font-bold leading-none">20+</p>
                <p className="text-sm text-white/90 mt-1">Years of<br />Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-20 overflow-hidden">
        <Image
          src="/images/callus.jpg"
          alt="Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#1a2e4a]/80" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Need a Roof Repair or Free Estimate?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Contact us today for a free, no-obligation estimate. We offer Senior and
            Veterans discounts on all services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#e85d04] hover:bg-[#c44e03] text-white px-8 py-4 rounded-full font-semibold transition-colors shadow-lg"
            >
              Request Free Estimate
            </Link>
            <a
              href="tel:9412678444"
              className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/40 text-white px-8 py-4 rounded-full font-semibold transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call (941) 267-8444
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">Customer Reviews</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e4a] mt-2">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={40}
                    height={40}
                    className="rounded-full object-cover"
                  />
                  <p className="font-semibold text-[#1a2e4a] text-sm">{t.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[#1a2e4a] mb-3">Serving Southwest Florida</h2>
          <p className="text-gray-600 mb-4">
            Proudly serving Manatee, Sarasota, and Pinellas counties.
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-500 mb-6">
            {[
              { name: "Bradenton", slug: "bradenton" },
              { name: "Sarasota", slug: "sarasota" },
              { name: "Parrish", slug: "parrish" },
              { name: "Palmetto", slug: "palmetto" },
              { name: "Ellenton", slug: "ellenton" },
              { name: "Lakewood Ranch", slug: "lakewood-ranch" },
              { name: "Venice", slug: "venice" },
              { name: "Osprey", slug: "osprey" },
              { name: "North Port", slug: "north-port" },
              { name: "Englewood", slug: "englewood" },
              { name: "St. Petersburg", slug: "st-petersburg" },
              { name: "Ruskin", slug: "ruskin" },
            ].map((city) => (
              <Link
                key={city.slug}
                href={`/service-areas/${city.slug}`}
                className="px-3 py-1 bg-gray-100 hover:bg-orange-50 hover:text-[#e85d04] rounded-full transition-colors"
              >
                {city.name}
              </Link>
            ))}
          </div>
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-1 text-[#e85d04] font-medium text-sm hover:underline"
          >
            View All Service Areas
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
