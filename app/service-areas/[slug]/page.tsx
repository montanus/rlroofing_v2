import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocationPageLayout from "../../components/LocationPageLayout";
import { locations, getLocation, getNearbyLocations, getCountyCities } from "../locations";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) return {};
  return {
    title: `Roofing Services in ${location.name}, FL`,
    description: location.intro,
    alternates: { canonical: `/service-areas/${slug}` },
  };
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();

  const county = location.countySlug ? getLocation(location.countySlug) : undefined;
  const cities = location.type === "county" ? getCountyCities(location.slug) : undefined;
  const nearby = getNearbyLocations(location);

  return <LocationPageLayout location={location} county={county} cities={cities} nearby={nearby} />;
}
