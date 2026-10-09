import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Insurance Dropping You Over Roof Age? | Florida's 15-Year Roof Law",
  description:
    "Florida law limits when insurers can drop you over roof age. If your roof is 15+ years old, you have the right to a professional inspection — RL Spencer Roofing is a licensed contractor qualified to perform it. Call (941) 267-8444.",
  alternates: { canonical: "/roof-age-insurance" },
};

const protections = [
  {
    title: "Under 15 Years Old",
    description:
      "Your insurer cannot refuse to issue or renew your policy solely because of your roof's age.",
  },
  {
    title: "15 Years or Older",
    description:
      "You have the legal right to a roof inspection by an authorized inspector, at your expense, before your insurer can require replacement.",
  },
  {
    title: "5+ Years of Life Remaining",
    description:
      "If that inspection certifies at least 5 more years of useful life, your insurer cannot drop you for age alone.",
  },
];

const helpOptions = [
  {
    title: "Roof Inspection & Documentation",
    description:
      "We inspect your roof and provide documentation of its condition and remaining useful life to support your case with your insurer.",
  },
  {
    title: "Full Roof Replacement",
    description:
      "If your roof doesn't qualify, we install a new, wind-rated roof — resetting your roof's age and often qualifying you for insurance discounts.",
  },
];

const checklist = [
  "Check your roof's actual age and permit history before assuming the worst",
  "If it's under 15 years old and age was cited as the sole reason for non-renewal, you may have grounds to challenge the notice",
  "If it's 15 years or older, you're entitled to request an inspection before your insurer can require replacement",
  "Get that inspection scheduled with a licensed roofing contractor before responding to your insurer",
];

export default function RoofAgeInsurancePage() {
  return (
    <>
      {/* Hero */}
      <div className="relative h-72 md:h-96 overflow-hidden flex items-center">
        <Image
          src="/images/rainingroof.jpg"
          alt="Aging roof on a Florida home"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#1a2e4a]/80" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#e85d04] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            Florida&apos;s 15-Year Roof Law
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
            Is Your Insurance Company Threatening to Drop You Over Your Roof&apos;s Age?
          </h1>
          <p className="text-white/85 text-lg leading-relaxed mb-8">
            Florida law limits when an insurer can refuse or drop your policy over roof age —
            and gives you the right to a professional inspection. RL Spencer Roofing is a
            licensed contractor qualified to perform that inspection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#apply"
              className="inline-flex items-center justify-center gap-2 bg-[#e85d04] hover:bg-[#c44e03] text-white px-8 py-4 rounded-full font-semibold text-base transition-colors shadow-lg"
            >
              Get My Free Roof Inspection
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

      {/* What the Law Protects */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">Know Your Rights</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e4a] mt-2">
              What Florida Law Actually Protects
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {protections.map((item) => (
              <div key={item.title} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <div className="w-10 h-10 bg-[#e85d04]/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-[#e85d04]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-[#1a2e4a] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licensed Contractor = Authorized Inspector */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">Two Ways We Can Help</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e4a] mt-2 mb-6">
                Licensed Roofing Contractors Are Authorized Inspectors
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Under Florida Statute 627.7011, an &quot;authorized inspector&quot; includes a roofing
                contractor licensed under Florida law — which RL Spencer Roofing is (License
                CCC1333382). That means we can perform the exact inspection the statute gives you
                the right to request.
              </p>
              <div className="space-y-5">
                {helpOptions.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#e85d04]/10 rounded-lg flex items-center justify-center text-[#e85d04]">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1a2e4a] mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-7 border border-gray-100 shadow-sm">
              <h3 className="font-semibold text-[#1a2e4a] mb-4">
                Got a Non-Renewal Notice? Here&apos;s What To Do
              </h3>
              <ul className="space-y-4">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-[#e85d04] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="apply" className="py-16 md:py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto">
            <ContactForm
              heading="Get My Free Roof Inspection"
              subheading="Tell us about your roof and your insurance notice — we'll help you figure out your next step."
              defaultService="Other"
              defaultMessage="My insurance company flagged my roof's age — I need an inspection/certification or replacement quote."
            />
          </div>
          <div className="max-w-xl mx-auto mt-8 text-xs text-gray-400 leading-relaxed text-center">
            <p>
              This page summarizes general provisions of{" "}
              <a
                href="https://www.flsenate.gov/Laws/Statutes/2024/627.7011"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#e85d04] hover:underline"
              >
                Florida Statute 627.7011
              </a>{" "}
              and is not legal or insurance advice. Confirm how the law applies to your specific
              policy with your insurance carrier or an attorney.
            </p>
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
