import type { Metadata } from "next";
import ServicePageLayout from "../../components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Roof Repair",
  description:
    "Professional roof repair services in Sarasota and Southwest Florida. From storm damage to leaks, RL Spencer Roofing fixes all roofing systems. Call (888) 507-6637.",
  alternates: { canonical: "/services/roof-repair" },
};

export default function RoofRepairPage() {
  return (
    <ServicePageLayout
      title="Roof Repair"
      subtitle="Fast, reliable repairs for all roofing systems"
      heroImage="/images/roof-repair.jpeg"
      heroAlt="Roof repair in Southwest Florida"
      breadcrumb="Roof Repair"
      intro="When your roof starts leaking or shows signs of damage, fast action prevents costly interior damage. RL Spencer Roofing provides prompt, professional roof repair services across Southwest Florida. Our licensed crew diagnoses the issue correctly the first time and uses quality materials that last."
      features={[
        {
          title: "Emergency Repairs",
          description:
            "Storm damage can't wait. We respond quickly to emergency calls and provide temporary weatherproofing when needed.",
        },
        {
          title: "All Roofing Systems",
          description:
            "We repair asphalt shingles, tile roofs, and metal roofing systems. No matter your roof type, we have the expertise.",
        },
        {
          title: "Leak Detection",
          description:
            "Our team uses proven methods to trace leaks to their source — not just the symptom — ensuring a lasting repair.",
        },
        {
          title: "Storm & Hurricane Damage",
          description:
            "After a storm, we provide thorough assessments and quality repairs. We work with your insurance adjuster.",
        },
        {
          title: "Flashing Repair",
          description:
            "Chimney, vent, and skylight flashing failures are a leading cause of leaks. We seal them correctly.",
        },
        {
          title: "10-Year Warranty",
          description:
            "Every repair is backed by our 10-Year Workmanship Warranty so you can have complete confidence.",
        },
      ]}
      processSteps={[
        {
          title: "Free Inspection",
          description: "We inspect your roof and identify all damage — at no charge to you.",
        },
        {
          title: "Written Estimate",
          description: "You receive a clear, itemized estimate before any work begins.",
        },
        {
          title: "Quality Repair",
          description: "Licensed crew performs the repair using manufacturer-approved materials.",
        },
        {
          title: "Final Walkthrough",
          description: "We review the completed work with you before we leave.",
        },
      ]}
    />
  );
}
