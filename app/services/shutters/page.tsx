import type { Metadata } from "next";
import ServicePageLayout from "../../components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Storm Shutters",
  description:
    "Professional storm shutter installation in Sarasota and Southwest Florida. Accordion, roll-down, panel, and Bahama shutters. Call RL Spencer Roofing: (941) 267-8444.",
  alternates: { canonical: "/services/shutters" },
};

export default function ShuttersPage() {
  return (
    <ServicePageLayout
      title="Storm Shutters"
      subtitle="Hurricane protection for your home and business"
      heroImage="/images/shutters.jpeg"
      heroAlt="Storm shutter installation Southwest Florida"
      breadcrumb="Storm Shutters"
      intro="In Florida's hurricane-prone climate, storm shutters are an essential investment that protects your home from high winds, flying debris, and water intrusion. RL Spencer Roofing installs all major shutter types and helps you choose the right solution for your property's needs and budget."
      features={[
        {
          title: "Accordion Shutters",
          description:
            "The most popular option in Florida. Permanently attached, easy to deploy, and provide excellent protection without storage hassles.",
        },
        {
          title: "Roll-Down Shutters",
          description:
            "Motorized or manual roll-down shutters offer maximum protection with clean, modern aesthetics. Ideal for large openings.",
        },
        {
          title: "Storm Panels",
          description:
            "Cost-effective aluminum or polycarbonate panels that store away when not in use. A great budget-friendly option.",
        },
        {
          title: "Bahama Shutters",
          description:
            "Decorative shutters that provide shade, privacy, and storm protection while enhancing your home's curb appeal.",
        },
        {
          title: "Impact Windows",
          description:
            "Permanently installed impact-resistant glass that provides protection 24/7 with no action required during storms.",
        },
        {
          title: "Professional Installation",
          description:
            "All shutters are installed by our licensed crew and properly permitted to meet Florida building codes.",
        },
      ]}
      processSteps={[
        {
          title: "Free Estimate",
          description: "We measure your openings, assess your needs, and provide a detailed quote.",
        },
        {
          title: "Product Selection",
          description: "We guide you through shutter options to find the best fit for your home and budget.",
        },
        {
          title: "Professional Install",
          description: "Our licensed crew installs your shutters with precision and proper permits.",
        },
        {
          title: "Demonstration",
          description: "We show you how to operate and maintain your new shutters.",
        },
      ]}
      calloutTitle="Get a Free Storm Shutter Estimate"
      calloutText="Don't wait until hurricane season is upon you. Contact us today and protect your home."
    />
  );
}
