import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about RL Spencer Roofing — a family-owned Florida Licensed contractor with 20+ years of nationwide experience, now serving Southwest Florida. Meet the team and discover our commitment to quality.",
  alternates: { canonical: "/about" },
};

const team = [
  { name: "Rob Montanus", role: "Owner & Founder" },
  { name: "Doug Montanus", role: "Owner & Partner" },
];

const milestones = [
  { year: "2006", event: "Company founded" },
  { year: "2010", event: "Expanded to screen enclosures & specialty structures" },
  { year: "2015", event: "Reached 500+ roofing projects completed" },
  { year: "2018", event: "GAF Master Elite Certified" },
  { year: "2022", event: "Expanded to Southwest Florida" },
  { year: "2024", event: "1,000+ roofs installed across 5 states" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <div className="bg-[#1a2e4a] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-white/60 mb-3">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">About Us</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-white">About RL Spencer Roofing</h1>
          <p className="text-white/70 mt-2">Family owned. Florida licensed. 20+ years of experience nationwide, 4 years serving Southwest Florida.</p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="/images/about-1-519x564.jpg"
                alt="RL Spencer Roofing team"
                width={519}
                height={564}
                className="rounded-2xl shadow-xl w-full object-cover"
              />
              <div className="absolute -bottom-5 -right-5 bg-[#1a2e4a] text-white rounded-xl p-5 shadow-lg hidden md:block">
                <p className="text-3xl font-bold">A+</p>
                <p className="text-sm text-white/80">BBB Rating</p>
              </div>
            </div>

            <div>
              <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e4a] mt-2 mb-6">
                Built on Trust, Quality &amp; Community
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                RL Spencer Roofing was founded in 2006 with a simple mission: deliver exceptional roofing and exterior work at a fair price,
                backed by workmanship you can count on. Over the next two decades, that mission
                took them across the country, building a reputation for quality on roofs in multiple states.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Four years ago, RL Spencer Roofing brought their 20+ years of nationwide experience to
                Southwest Florida — and quickly became a trusted name for homeowners across the region.
                We handle everything from emergency roof repairs to complete lanai construction,
                storm shutters, screen enclosures, and more.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We take the time to perform thorough inspections and assessments before starting any
                project, so you always know what to expect. Every job is backed by our
                <strong className="text-[#1a2e4a]"> 10-Year Workmanship Warranty</strong>.
              </p>

              <div className="grid grid-cols-3 gap-4 p-5 bg-gray-50 rounded-xl mb-8">
                {[
                  { value: "20+", label: "Years in Business" },
                  { value: "1,000+", label: "Projects Completed" },
                  { value: "5", label: "States Served" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="text-2xl font-bold text-[#e85d04]">{s.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#e85d04] hover:bg-[#c44e03] text-white px-7 py-3.5 rounded-full font-semibold transition-colors shadow-md"
              >
                Get a Free Estimate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Tabs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">The RL Spencer Difference</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e4a] mt-2">Why Customers Choose Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Local & Family Owned",
                icon: "🏡",
                description:
                  "We&apos;re a locally owned company rooted in the Sarasota community. When you call us, you&apos;re talking to the owners — not a call center. We take every project personally.",
              },
              {
                title: "Dedicated Professionals",
                icon: "🔧",
                description:
                  "Our team of project managers, crew members, and support staff are with you every step of the way. All contractors are fully licensed with years of training and experience.",
              },
              {
                title: "Competitive Pricing",
                icon: "💰",
                description:
                  "Our prices are competitive and we offer a 5% Senior Discount and Veterans Discount on all services. We believe quality workmanship should be accessible to everyone.",
              },
            ].map((card) => (
              <div key={card.title} className="bg-white rounded-xl p-7 shadow-sm border border-gray-100">
                <div className="text-3xl mb-4">{card.icon}</div>
                <h3 className="text-lg font-semibold text-[#1a2e4a] mb-3">{card.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: card.description }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licenses & Certifications */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">Credentials</span>
            <h2 className="text-3xl font-bold text-[#1a2e4a] mt-2">Licensed, Certified &amp; Insured</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#e85d04]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#e85d04]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Roofing Contractor</p>
                  <p className="font-bold text-[#1a2e4a] text-lg">CCC1333382</p>
                  <a
                    href="https://www.myfloridalicense.com/LicenseDetail.asp?SID=&id=9E41B174E65B5DCB71619902F289CD99"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#e85d04] text-sm hover:underline"
                  >
                    Verify License →
                  </a>
                </div>
              </div>
            </div>
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#e85d04]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#e85d04]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Specialty Structure Contractor</p>
                  <p className="font-bold text-[#1a2e4a] text-lg">SCC131153192</p>
                  <a
                    href="https://www.myfloridalicense.com/LicenseDetail.asp?SID=&id=21573A0453BF7CCEE281C003D36B1EE0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#e85d04] text-sm hover:underline"
                  >
                    Verify License →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="py-16 bg-[#1a2e4a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-white/70 mb-8 max-w-md mx-auto">
            Contact us today for a free estimate on your roofing or exterior project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#e85d04] hover:bg-[#c44e03] text-white px-8 py-4 rounded-full font-semibold transition-colors"
            >
              Get Free Estimate
            </Link>
            <a
              href="tel:8885076637"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-full font-semibold transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              (888) 507-6637
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
