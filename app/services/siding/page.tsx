import type { Metadata } from "next";
import ServicePageLayout from "../../components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Siding Installation & Repair",
  description:
    "Professional siding installation, repair, and replacement in Southwest Florida. Durable materials for Florida's climate. RL Spencer Roofing. Call (941) 267-8444.",
  alternates: { canonical: "/services/siding" },
};

export default function SidingPage() {
  return (
    <ServicePageLayout
      title="Siding"
      subtitle="Siding installation, repair & replacement"
      heroImage="/images/siding.png"
      heroAlt="Siding installation Southwest Florida"
      breadcrumb="Siding"
      intro="Your home's siding is its first line of defense against Florida's heat, humidity, and storms. RL Spencer Roofing installs, repairs, and replaces siding using durable materials designed to perform in Florida's demanding climate — while enhancing your home's curb appeal and energy efficiency."
      features={[
        {
          title: "Vinyl Siding",
          description:
            "Low-maintenance, cost-effective, and available in dozens of colors and profiles. An excellent choice for Florida homes.",
        },
        {
          title: "Fiber Cement Siding",
          description:
            "James Hardie and similar products offer exceptional durability, rot resistance, and a premium look.",
        },
        {
          title: "Storm Damage Repair",
          description:
            "Hurricane-damaged siding replaced promptly. We work with insurance adjusters to document and repair damage.",
        },
        {
          title: "Wood Siding",
          description:
            "Cedar and other wood siding options for homeowners who want the classic, natural aesthetic.",
        },
        {
          title: "Seamless Installation",
          description:
            "Proper installation with sealed joints and moisture barriers to prevent water intrusion behind the siding.",
        },
        {
          title: "Color Matching",
          description:
            "When repairing, we source matching material to blend repairs seamlessly with the existing siding.",
        },
      ]}
    />
  );
}
