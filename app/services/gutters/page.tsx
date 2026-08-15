import type { Metadata } from "next";
import ServicePageLayout from "../../components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Gutters",
  description:
    "Gutter installation, repair, and replacement in Southwest Florida. Seamless aluminum gutters and gutter guards. RL Spencer Roofing. Call (888) 507-6637.",
  alternates: { canonical: "/services/gutters" },
};

export default function GuttersPage() {
  return (
    <ServicePageLayout
      title="Gutters"
      subtitle="Protect your home from water damage with quality gutters"
      heroImage="/images/gutters.png"
      heroAlt="Gutter installation Southwest Florida"
      breadcrumb="Gutters"
      intro="Properly functioning gutters are essential for protecting your home from water damage by directing rainwater away from your roof, foundation, and landscaping. RL Spencer Roofing installs, repairs, and replaces gutter systems using quality materials that handle Florida's heavy rainfall."
      features={[
        {
          title: "Seamless Aluminum Gutters",
          description:
            "Custom-fabricated on-site for a perfect fit. Seamless gutters have fewer joints, reducing the risk of leaks.",
        },
        {
          title: "Gutter Guards",
          description:
            "Keep gutters clear of leaves and debris with professional gutter guard installation — less cleaning, better flow.",
        },
        {
          title: "Gutter Repair",
          description:
            "Sagging, leaking, or detached gutters repaired quickly to prevent water damage to your fascia and foundation.",
        },
        {
          title: "Downspout Installation",
          description:
            "Properly placed and sized downspouts direct water away from your foundation and landscaping.",
        },
        {
          title: "Color Options",
          description:
            "Available in a wide range of colors to match your home's trim and siding for a clean, finished look.",
        },
        {
          title: "Full Replacement",
          description:
            "Old, failing gutter systems fully replaced with new seamless gutters for long-term performance.",
        },
      ]}
    />
  );
}
