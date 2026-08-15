import type { Metadata } from "next";
import ServicePageLayout from "../../components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Carports",
  description:
    "Custom carport construction in Southwest Florida. RL Spencer Roofing builds durable, attractive carports to complement your property. Licensed contractor. Call (888) 507-6637.",
  alternates: { canonical: "/services/carports" },
};

export default function CarportsPage() {
  return (
    <ServicePageLayout
      title="Carports"
      subtitle="Custom carport construction built to last"
      heroImage="/images/carports.png"
      heroAlt="Carport construction Southwest Florida"
      breadcrumb="Carports"
      intro="Protect your vehicles and add versatile covered space to your property with a custom carport from RL Spencer Roofing. We offer a variety of styles and designs to complement your home while delivering maximum functionality and durability in Florida's climate."
      features={[
        {
          title: "Custom Designs",
          description:
            "We design carports to match your home's architecture and meet your specific size and style requirements.",
        },
        {
          title: "Single & Double Bay",
          description:
            "From single-vehicle carports to multi-vehicle structures, we build to accommodate your needs.",
        },
        {
          title: "Attached & Freestanding",
          description:
            "Whether attached to your home or freestanding, we design and build carports that look great and last.",
        },
        {
          title: "Durable Materials",
          description:
            "We use aluminum, steel, and other materials engineered to withstand Florida's heat, humidity, and storms.",
        },
        {
          title: "Permit Included",
          description:
            "All carport construction is properly permitted and inspected to meet local building codes.",
        },
        {
          title: "Licensed Contractor",
          description:
            "Built by our Florida Licensed Specialty Structure Contractor team under license SCC131153192.",
        },
      ]}
      processSteps={[
        {
          title: "Site Visit",
          description: "We assess your property and discuss your carport vision and requirements.",
        },
        {
          title: "Design & Permit",
          description: "We design your carport and handle all permit applications.",
        },
        {
          title: "Construction",
          description: "Our experienced crew builds your carport on time and on budget.",
        },
        {
          title: "Final Inspection",
          description: "We ensure everything passes inspection and meets your expectations.",
        },
      ]}
    />
  );
}
