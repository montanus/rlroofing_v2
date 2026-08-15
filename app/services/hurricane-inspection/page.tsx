import type { Metadata } from "next";
import ServicePageLayout from "../../components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Pre-Scheduled Post-Hurricane Inspection | RL Spencer Roofing",
  description:
    "Sign up before hurricane season and guarantee your spot for a post-storm roof inspection. RL Spencer Roofing serves Southwest Florida — don't wait in line after the storm.",
  alternates: { canonical: "/services/hurricane-inspection" },
};

export default function HurricaneInspectionPage() {
  return (
    <ServicePageLayout
      title="Pre-Scheduled Post-Hurricane Inspection"
      subtitle="Sign up before the storm — guarantee your place in line"
      heroImage="/images/roof-repair.jpeg"
      heroAlt="Post-hurricane roof inspection in Southwest Florida"
      breadcrumb="Hurricane Inspection"
      intro="After a major hurricane hits Southwest Florida, every roofing contractor in the region is booked for weeks. Homeowners who call after the storm wait — sometimes in homes with active leaks and exposed roofs. RL Spencer's pre-scheduled inspection program solves that problem. Sign up before hurricane season, and if a named storm affects our service area, you're already in the queue."
      features={[
        {
          title: "Priority Scheduling",
          description:
            "Pre-registered customers move to the front of the line. No competing with thousands of homeowners calling the day after a storm.",
        },
        {
          title: "Full Roof Assessment",
          description:
            "Our licensed inspectors check every part of your roof — shingles, flashing, decking, gutters, and soffits — for storm damage.",
        },
        {
          title: "Documented Damage Report",
          description:
            "You receive a written report with photos documenting all damage found, ready to hand to your insurance adjuster.",
        },
        {
          title: "Insurance Coordination",
          description:
            "We work directly with your insurance company to ensure all covered damage is properly documented and claimed.",
        },
        {
          title: "Emergency Tarping",
          description:
            "If your roof has openings that can't wait for a full repair, we tarp them immediately to stop water intrusion.",
        },
        {
          title: "Repair Estimate Included",
          description:
            "Every inspection includes a clear, itemized repair estimate so you know exactly what it will take to restore your roof.",
        },
      ]}
      processSteps={[
        {
          title: "Pre-Register",
          description: "Sign up before hurricane season starts. Your name goes on our priority list.",
        },
        {
          title: "Storm Hits",
          description: "If a named storm affects Southwest Florida, we activate the inspection schedule.",
        },
        {
          title: "We Contact You",
          description: "Our team reaches out to schedule your inspection — no chasing us down required.",
        },
        {
          title: "Inspection & Report",
          description: "We inspect, document all damage, and give you everything you need for your insurance claim.",
        },
      ]}
      calloutTitle="Don't Wait Until After the Storm"
      calloutText="Pre-register now and guarantee your spot. Hurricane season runs June through November — sign up today."
    />
  );
}
