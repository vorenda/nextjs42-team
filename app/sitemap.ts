import { MetadataRoute } from "next";

const baseUrl = "https://directtitleloans.com";

// Services
const services = [
  "car-title-loans",
  "rv-title-loans",
  "motorcycle-title-loans",
  "commercial-truck-title-loans",
  "title-loan-refinancing",
  "online-title-loans",
];

// States and cities
const locations = {
  california: ["los-angeles", "san-diego"],
  texas: ["dallas", "houston"],
  washington: ["seattle", "tacoma"],
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/apply`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/e-consent`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/ccpa-privacy-rights`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Service pages
  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${baseUrl}/services/${service}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // State hub pages
  const statePages: MetadataRoute.Sitemap = Object.keys(locations).map((state) => ({
    url: `${baseUrl}/locations/${state}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // City pages
  const cityPages: MetadataRoute.Sitemap = Object.entries(locations).flatMap(([state, cities]) =>
    cities.map((city) => ({
      url: `${baseUrl}/locations/${state}/${city}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }))
  );

  return [...staticPages, ...servicePages, ...statePages, ...cityPages];
}
