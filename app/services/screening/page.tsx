import type { Metadata } from "next";
import Link from "next/link";
import ServicePageLayout from "../../components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Screening",
  description:
    "Solar and insect screening for lanais, pool cages, and porches in Southwest Florida. Installed with premium Phifer solar screening fabric. Call RL Spencer Roofing: (941) 267-8444.",
  alternates: { canonical: "/services/screening" },
};

const screeningProducts = [
  {
    title: "SunTex® 80/90 Solar Screen",
    description:
      "Blocks 80–90% of the sun's heat and glare while keeping insects out — ideal for pool cages and lanais that face intense afternoon sun.",
  },
  {
    title: "SunTex® 95/97",
    description:
      "An extra-dense weave for maximum heat and glare reduction on west- and south-facing exposures where sun control matters most.",
  },
  {
    title: "Solar Insect Screening",
    description:
      "Vinyl-coated fiberglass mesh that blocks up to 65% of solar heat while providing standard insect protection — our most popular everyday screen.",
  },
  {
    title: "SunScreen® Solar Screen Fabric",
    description:
      "Blocks up to 70% of solar heat and glare for a noticeably cooler, more comfortable outdoor space.",
  },
  {
    title: "Super Solar Screening+",
    description:
      "Blocks up to 90% of solar heat and helps protect furniture, flooring, and carpet from UV fading.",
  },
];

const screeningFeatures = [
  {
    title: "Pool Cage Rescreening",
    description:
      "Torn or sun-worn pool cage screens replaced panel by panel with premium, taut, long-lasting screening.",
  },
  {
    title: "Lanai & Patio Screening",
    description:
      "Enclose or refresh your lanai and patio with solar or insect screening built for Florida's sun and storms.",
  },
  {
    title: "Porch & Entryway Screens",
    description:
      "Custom-fit screening for porches and entryways that keeps bugs out without blocking the breeze.",
  },
  {
    title: "Pet-Resistant Screening",
    description:
      "Heavy-duty, tear-resistant screen options for homes with dogs and cats that spend time outdoors.",
  },
  {
    title: "No-See-Um Mesh",
    description:
      "Tight-weave mesh that stops even the smallest biting insects while maintaining airflow and visibility.",
  },
  {
    title: "Full Enclosure Rescreens",
    description:
      "Complete rescreening of large pool cages and enclosures, panel by panel, with minimal disruption to your yard.",
  },
];

export default function ScreeningPage() {
  return (
    <ServicePageLayout
      title="Screening"
      subtitle="Solar & insect screening for lanais, pool cages, and porches"
      heroImage="/images/screens.jpg"
      heroAlt="Solar and insect screening for lanais and pool cages in Southwest Florida"
      breadcrumb="Screening"
      intro="RL Spencer Roofing installs and replaces screening for lanais, pool cages, porches, and patio enclosures across Southwest Florida. Whether you need standard insect protection or heat-blocking solar screen, we fit every panel with premium materials built to hold up to Florida's sun and storms."
      features={screeningFeatures}
      processSteps={[
        {
          title: "Free Estimate",
          description: "We inspect your enclosure and measure every panel to provide a detailed quote.",
        },
        {
          title: "Material Selection",
          description: "We help you choose the right screen density and solar rating for your exposure and budget.",
        },
        {
          title: "Professional Install",
          description: "Our crew rescreens panel by panel for a tight, clean, long-lasting fit.",
        },
        {
          title: "Final Walkthrough",
          description: "We walk the enclosure with you to confirm every panel meets our standards.",
        },
      ]}
      calloutTitle="Get a Free Screening Estimate"
      calloutText="Contact us today for a free, no-obligation screening estimate. We serve Sarasota and all of Southwest Florida."
      topContent={
        <>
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
                    Solar Solutions for Southwest Florida Homes
                  </h2>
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

          {/* Phifer Solar Screening Material */}
          <section className="py-16 md:py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 max-w-2xl mx-auto">
                <span className="text-[#e85d04] text-sm font-semibold uppercase tracking-wider">Premium Materials</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e4a] mt-2 mb-4">
                  Screening Built with Phifer Solar Fabric
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  We screen and rescreen with{" "}
                  <a
                    href="https://www.phifer.com/browse-products/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#e85d04] font-medium hover:underline"
                  >
                    Phifer
                  </a>{" "}
                  solar screening fabrics — an industry-leading manufacturer trusted for
                  durable, fade-resistant screen built to cut solar heat and glare while
                  keeping the bugs out.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {screeningProducts.map((product) => (
                  <div key={product.title} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 bg-[#e85d04]/10 rounded-lg flex items-center justify-center mb-4">
                      <svg className="w-5 h-5 text-[#e85d04]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <h3 className="font-semibold text-[#1a2e4a] mb-2">{product.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      }
    />
  );
}
