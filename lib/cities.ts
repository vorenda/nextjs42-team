// City data loading utilities for Anti-Doorway city pages
import fs from "fs";
import path from "path";

// City page data interface
export interface CityPageData {
  id: string;
  city: string;
  slug: string;
  state: string;
  stateCode: string;
  stateSlug: string;
  countyName: string;
  seo: {
    title: string;
    metaDescription: string;
    canonicalUrl: string;
  };
  hero: {
    h1: string;
    ctaText: string;
    ctaUrl: string;
  };
  localProof: {
    directions: string;
    landmarks: string[];
    highway: string;
    exit: string;
  };
  nap: {
    name: string;
    street: string;
    city: string;
    state: string;
    zip: string;
    phone: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
  productLinks: {
    intro: string;
    services: Array<{
      name: string;
      slug: string;
      url: string;
    }>;
  };
  stateCompliance: {
    headline: string;
    intro: string;
    keyPoints: string[];
    regulatoryBody: string;
    disclaimer: string;
  };
  nearbyLocations: {
    intro: string;
    cities: Array<{
      name: string;
      slug: string;
      stateSlug: string;
      url: string;
      distanceMiles: number;
    }>;
  };
  faq: Array<{
    question: string;
    answer: string;
  }>;
  breadcrumbs: Array<{
    label: string;
    url: string;
  }>;
}

// State slug to state code mapping
const stateCodeMap: Record<string, string> = {
  california: "ca",
  texas: "tx",
  washington: "wa",
};

// Get city data by state slug and city slug
export function getCityData(
  stateSlug: string,
  citySlug: string
): CityPageData | null {
  try {
    const stateCode = stateCodeMap[stateSlug];
    if (!stateCode) return null;

    const filename = `${citySlug}-${stateCode}.json`;
    const filePath = path.join(process.cwd(), "city-pages", filename);

    if (!fs.existsSync(filePath)) return null;

    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data) as CityPageData;
  } catch {
    return null;
  }
}

// Get all cities for static generation
export function getAllCities(): CityPageData[] {
  try {
    const dir = path.join(process.cwd(), "city-pages");
    if (!fs.existsSync(dir)) return [];

    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".json"))
      .map((f) => {
        const filePath = path.join(dir, f);
        const data = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(data) as CityPageData;
      });
  } catch {
    return [];
  }
}

// Get cities by state slug
export function getCitiesByState(stateSlug: string): CityPageData[] {
  return getAllCities().filter((city) => city.stateSlug === stateSlug);
}

// Generate static params for all city pages
export function generateCityStaticParams(): Array<{
  state: string;
  city: string;
}> {
  const cities = getAllCities();
  return cities.map((city) => ({
    state: city.stateSlug,
    city: city.slug,
  }));
}
