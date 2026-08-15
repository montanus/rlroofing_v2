import Image from "next/image";
import Link from "next/link";

interface ServicePageLayoutProps {
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  breadcrumb: string;
  intro: string;
  features: { title: string; description: string }[];
  processSteps?: { title: string; description: string }[];
  calloutTitle?: string;
  calloutText?: string;
  topContent?: React.ReactNode;
  children?: React.ReactNode;
}

export default function ServicePageLayout({
  title,
  subtitle,
  heroImage,
  heroAlt,
  breadcrumb,
  intro,
  features,
  processSteps,
  calloutTitle,
  calloutText,
  topContent,
  children,
}: ServicePageLayoutProps) {
  return (
    <>
      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <Image src={heroImage} alt={heroAlt} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-[#1a2e4a]/70" />
        <div className="absolute inset-0 flex flex-col justify-end max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <nav className="text-sm text-white/60 mb-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services/roof-repair" className="hover:text-white transition-colors">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{breadcrumb}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-white">{title}</h1>
          <p className="text-white/80 mt-1 text-lg">{subtitle}</p>
        </div>
      </div>

      {topContent}

      {/* Main Content */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-gray-600 text-lg leading-relaxed">{intro}</p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {features.map((feature) => (
              <div key={feature.title} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <div className="w-10 h-10 bg-[#e85d04]/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-[#e85d04]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-semibold text-[#1a2e4a] mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Process Steps */}
          {processSteps && processSteps.length > 0 && (
            <div className="mb-14">
              <h2 className="text-2xl font-bold text-[#1a2e4a] mb-8">Our Process</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {processSteps.map((step, i) => (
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
          )}

          {children}
        </div>
      </section>

      {/* Callout CTA */}
      <section className="py-14 bg-[#1a2e4a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">
            {calloutTitle ?? `Ready for a Free ${title} Estimate?`}
          </h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            {calloutText ??
              "Contact RL Spencer Roofing today. We serve Sarasota and all of Southwest Florida."}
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
