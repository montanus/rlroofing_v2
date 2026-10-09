import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "My Safe Florida Home Grant | Up to $10,000 Toward a New Roof",
  description:
    "Florida homeowners may qualify for up to $10,000 through the My Safe Florida Home Program to help pay for hurricane-mitigation roof work. RL Spencer Roofing completes the eligible work. Call (941) 267-8444.",
  alternates: { canonical: "/grant" },
};

const eligibility = [
  "Home is your homestead (has a homestead exemption)",
  "Insured value of $700,000 or less (waived for low-income applicants)",
  "Home was built, or had a building permit issued, before January 1, 2008",
  "Household income at or below 120% of your county's median income for this cycle",
];

const covered = [
  {
    title: "Roof-to-Wall Connections",
    description:
      "Hurricane clips and straps that tie your roof structure securely to the walls below.",
  },
  {
    title: "Enhanced Roof Deck Attachment",
    description:
      "Ring-shank nails and reinforced fastening that keep your roof deck from lifting in high wind.",
  },
  {
    title: "Secondary Water-Resistance Barrier",
    description:
      "An extra underlayment layer that keeps water out even if the roof covering is damaged.",
  },
  {
    title: "Wind-Rated Roof Covering",
    description:
      "Replacement of your roof covering with a wind-rated system built for Florida's storms.",
  },
];

const steps = [
  {
    title: "Free Wind Mitigation Inspection",
    description:
      "Apply through the state's My Safe Florida Home Program for a no-cost inspection of your home.",
  },
  {
    title: "Grant Approval",
    description:
      "If your home qualifies, the state approves funding toward eligible roof improvements — up to $10,000. Low-income homeowners may qualify for the full amount with no matching contribution required.",
  },
  {
    title: "We Complete the Eligible Work",
    description:
      "RL Spencer performs the qualifying roof improvements to the state's hurricane-mitigation standards.",
  },
  {
    title: "Submit for Your Grant Funds",
    description:
      "Submit your completed work through the state process to receive your grant reimbursement.",
  },
];

export default function GrantPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative h-72 md:h-96 overflow-hidden flex items-center">
        <Image
          src="/images/rainingroof.jpg"
          alt="Florida home roof in a storm"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#1a2e4a]/80" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#e85d04] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            My Safe Florida Home Program
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
            Get Up to $10,000 Toward a New Roof
          </h1>
          <p className="text-white/85 text-lg leading-relaxed mb-8">
            Florida&apos;s My Safe Florida Home Program helps eligible homeowners pay for
            hurricane-mitigation roof work with a state grant. RL Spencer Roofing completes
            the eligible improvements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#apply"
              className="inline-flex items-center justify-center gap-2 bg-[#e85d04] hover:bg-[#c44e03] text-white px-8 py-4 rounded-full font-semibold text-base transition-colors shadow-lg"
            >
              See If I Qualify
            </a>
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
        </div>
      </div>

      {/* How It Works */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e4a] mt-2">
              From Inspection to a New, Storm-Ready Roof
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.title} className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-9 h-9 bg-[#e85d04] text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {i + 1}
                  </span>
                  <h3 className="font-semibold text-[#1a2e4a] text-sm">{step.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed pl-12">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Covered */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">Eligible Roof Work</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e4a] mt-2">
              What the Grant Can Cover
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {covered.map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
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
        </div>
      </section>

      {/* Eligibility + Form */}
      <section id="apply" className="py-16 md:py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">Do You Qualify?</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e4a] mt-2 mb-6">
                General Eligibility Requirements
              </h2>
              <ul className="space-y-4 mb-8">
                {eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-[#e85d04] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 text-sm text-gray-600 leading-relaxed">
                <p className="mb-2">
                  The state contributes up to $2 for every $1 a homeowner invests, up to a $10,000
                  grant. Low-income homeowners (at or below 80% of county median income) may
                  qualify for the full $10,000 with no matching contribution required.
                </p>
                <p>
                  Eligibility, funding availability, and application windows are set and updated
                  by the State of Florida and can change. Confirm current status at{" "}
                  <a
                    href="https://www.mysafeflhome.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#e85d04] font-medium hover:underline"
                  >
                    mysafeflhome.com
                  </a>{" "}
                  before applying. RL Spencer Roofing is a licensed roofing contractor that
                  performs grant-eligible work — we are not the state program administrator and
                  can&apos;t guarantee approval or award amounts.
                </p>
              </div>
            </div>
            <div>
              <ContactForm
                heading="See If Your Roof Qualifies"
                subheading="Tell us about your home and we'll help you understand your options — including grant-eligible roof work."
                defaultService="Roof Replacement"
                defaultMessage="I'm interested in the My Safe Florida Home grant for roof work."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-14 bg-[#1a2e4a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Licensed, Local, and Ready to Help
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            RL Spencer Roofing has served Southwest Florida since 2006, backed by a 10-Year
            Workmanship Warranty on every job.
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
              Call (941) 267-8444
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
