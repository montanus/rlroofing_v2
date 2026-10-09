import type { MetadataRoute } from "next";
import { posts } from "./blog/posts";
import { locations } from "./service-areas/locations";

const baseUrl = "https://www.rlspencerroofing.com";

const services = [
  "roof-repair",
  "roof-replacement",
  "lanai",
  "shutters",
  "carports",
  "gutters",
  "siding",
  "screening",
  "hurricane-inspection",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/video-blog`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/grant`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/roof-age-insurance`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/service-areas`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...services.map((slug) => ({
      url: `${baseUrl}/services/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...locations.map((location) => ({
      url: `${baseUrl}/service-areas/${location.slug}`,
      changeFrequency: "monthly" as const,
      priority: location.type === "county" ? 0.7 : 0.6,
    })),
    ...posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ];
}
