import type { Metadata } from "next";
import Image from "next/image";
import ServicePageLayout from "../../components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Lanai & Screen Enclosures",
  description:
    "Custom lanai construction and professional screen enclosure repair in Southwest Florida. RL Spencer Roofing — Licensed Specialty Structure Contractor. Call (941) 267-8444.",
  alternates: { canonical: "/services/lanai" },
};

export default function LanaiPage() {
  return (
    <ServicePageLayout
      title="Lanai & Screen Enclosures"
      subtitle="Expand your outdoor living with custom lanai construction"
      heroImage="/images/screen-patio1.jpg"
      heroAlt="Lanai and screen enclosure in Southwest Florida"
      breadcrumb="Lanai & Screen Enclosures"
      intro="A beautiful lanai or screen enclosure transforms your outdoor space into a comfortable, bug-free retreat. As a Florida Licensed Specialty Structure Contractor (SCC131153192), RL Spencer Roofing designs and builds custom screen enclosures, patios, and pool cages that complement your home and stand up to Florida's weather."
      features={[
        {
          title: "Custom Lanai Construction",
          description:
            "We design and build custom screened lanais that blend seamlessly with your home's architecture and maximize outdoor living.",
        },
        {
          title: "Pool Screen Enclosures",
          description:
            "Protect your pool area from insects, debris, and UV rays with a professionally constructed pool cage.",
        },
        {
          title: "Screen Re-Screening",
          description:
            "Torn or sagging screens? We re-screen any size enclosure using heavy-duty, UV-resistant screen material.",
        },
        {
          title: "Screen Repair",
          description:
            "Quick turnaround on panel repairs. We carry a wide range of screen types for most enclosure systems.",
        },
        {
          title: "Patio Screen Rooms",
          description:
            "Convert your open patio into a fully screened, comfortable outdoor room for year-round enjoyment.",
        },
        {
          title: "Licensed & Permitted",
          description:
            "All construction is properly permitted and inspected. Licensed under SCC131153192.",
        },
      ]}
      processSteps={[
        {
          title: "Free Consultation",
          description: "We visit your property, discuss your vision, and take measurements.",
        },
        {
          title: "Design & Permit",
          description: "We create your design and handle all permit applications.",
        },
        {
          title: "Construction",
          description: "Our crew builds your enclosure efficiently with minimal disruption.",
        },
        {
          title: "Inspection & Handoff",
          description: "Final inspection ensures everything meets code. We walk you through your new space.",
        },
      ]}
    >
      {/* Extra image */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div className="relative rounded-xl overflow-hidden h-64">
          <Image src="/images/screen-patio1.jpg" alt="Screen enclosure" fill className="object-cover" />
        </div>
        <div className="relative rounded-xl overflow-hidden h-64">
          <Image src="/images/screen-patio2.jpg" alt="Lanai construction" fill className="object-cover" />
        </div>
      </div>
    </ServicePageLayout>
  );
}
