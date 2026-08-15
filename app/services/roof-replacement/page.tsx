import type { Metadata } from "next";
import ServicePageLayout from "../../components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Roof Replacement",
  description:
    "Complete roof replacement in Sarasota and Southwest Florida. Shingles, tile, and metal roofing systems. Licensed Florida contractor. Call RL Spencer Roofing: (888) 507-6637.",
  alternates: { canonical: "/services/roof-replacement" },
};

export default function RoofReplacementPage() {
  return (
    <ServicePageLayout
      title="Roof Replacement"
      subtitle="Complete roof replacements built for Florida's climate"
      heroImage="/images/roofing.png"
      heroAlt="Roof replacement Southwest Florida"
      breadcrumb="Roof Replacement"
      intro="When repairs are no longer enough, a full roof replacement from RL Spencer Roofing delivers lasting protection for your home or business. We work with all major roofing systems — shingles, tile, and metal — and match the right system to your budget, style, and the demands of Florida's weather."
      features={[
        {
          title: "Asphalt Shingles",
          description:
            "Cost-effective and attractive, asphalt shingles are the most popular choice. We install GAF, Owens Corning, and other leading brands.",
        },
        {
          title: "Tile Roofing",
          description:
            "Concrete and clay tile offer unmatched longevity and the classic Florida aesthetic. Ideal for homes that want curb appeal and durability.",
        },
        {
          title: "Metal Roofing",
          description:
            "Standing seam and metal shingles provide outstanding wind resistance and energy efficiency — perfect for Florida's hurricane season.",
        },
        {
          title: "GAF Master Elite",
          description:
            "As a GAF certified contractor, we can offer enhanced system warranties that go beyond standard coverage.",
        },
        {
          title: "Permitting & Inspections",
          description:
            "We handle all permitting paperwork and coordinate inspections so the process is seamless for you.",
        },
        {
          title: "10-Year Workmanship Warranty",
          description:
            "Our warranty backs the quality of our installation — in addition to manufacturer material warranties.",
        },
      ]}
      processSteps={[
        {
          title: "Free Assessment",
          description: "We inspect your current roof and discuss replacement options that fit your needs.",
        },
        {
          title: "Material Selection",
          description: "Choose from shingles, tile, or metal. We provide samples and pricing for each.",
        },
        {
          title: "Tear-Off & Install",
          description: "We remove the old roofing, inspect the deck, and install your new system.",
        },
        {
          title: "Cleanup & Inspection",
          description: "We clean up completely and conduct a final quality inspection before sign-off.",
        },
      ]}
    />
  );
}
