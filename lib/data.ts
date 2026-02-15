// Data loading utilities for the Direct Title Loans website
import fs from "fs";
import path from "path";

export interface Service {
  name: string;
  slug: string;
  category: string;
  description: string;
}

export interface Location {
  id: string;
  name: string;
  slug: string;
  state: string;
  stateCode: string;
  countyName: string;
  localAreaCode: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  localFacts: {
    landmarks: string[];
    highways: string[];
    majorExits: string[];
    neighboringTowns: string[];
  };
  neuralMesh: {
    ringPosition: number;
    neighbors: Array<{
      id: string;
      name: string;
      slug: string;
      distanceMiles: number;
    }>;
  };
}

export interface StateInfo {
  name: string;
  code: string;
  cityCount: number;
}

// City Page Interface
export interface CityPage {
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

// State Compliance Interface
export interface StateCompliance {
  stateCode: string;
  stateName: string;
  serviceNiche: string;
  lastUpdated: string;
  researchSources: string[];
  legalStatus: {
    isLegal: boolean;
    loanTypeAllowed: string;
    restrictions: string;
  };
  regulations: {
    maxLoanAmount: string;
    maxAPR: string;
    maxLoanTerm: string;
    minLoanTerm?: string;
    allowsRollover: boolean;
    coolingOffPeriod: string;
  };
  fees: {
    maxOriginationFee: string;
    maxLatePaymentFee: string;
  };
  licensing: {
    required: boolean;
    licenseType: string;
    regulatoryBody: string;
    regulatoryUrl: string;
  };
  consumerProtections: {
    rightToRescind: {
      available: boolean;
      period: string;
    };
    requiredDisclosures: string[];
    prohibitedPractices: string[];
  };
  localOrdinances?: {
    citiesWithRestrictions: string[];
    commonRestrictions: string[];
  };
  cityPageContent: {
    headline: string;
    intro: string;
    keyPoints: string[];
    disclaimer: string;
  };
}

// Services data
export const services: Service[] = [
  {
    name: "Car Title Loans",
    slug: "car-title-loans",
    category: "Vehicle Title Loans",
    description: "Get fast cash using your car, truck, SUV, or sedan title as collateral while continuing to drive your vehicle",
  },
  {
    name: "Motorcycle Title Loans",
    slug: "motorcycle-title-loans",
    category: "Vehicle Title Loans",
    description: "Access emergency funds using your motorcycle title as collateral with same-day approval available",
  },
  {
    name: "RV Title Loans",
    slug: "rv-title-loans",
    category: "Recreational Vehicle Loans",
    description: "Borrow against your RV or motorhome title to get the cash you need while keeping your recreational vehicle",
  },
  {
    name: "Commercial Truck Title Loans",
    slug: "commercial-truck-title-loans",
    category: "Commercial Vehicle Loans",
    description: "Business financing using your commercial truck or semi-truck title as collateral to fund operations",
  },
  {
    name: "Title Loan Refinancing",
    slug: "title-loan-refinancing",
    category: "Refinancing Services",
    description: "Lower your monthly payments by refinancing an existing title loan with better rates and terms",
  },
  {
    name: "Online Title Loans",
    slug: "online-title-loans",
    category: "Digital Services",
    description: "Apply for a title loan entirely online with same-day approval and funding without visiting a store",
  },
];

// States data
export const states: StateInfo[] = [
  { name: "California", code: "CA", cityCount: 2 },
  { name: "Texas", code: "TX", cityCount: 2 },
  { name: "Washington", code: "WA", cityCount: 2 },
];

// Helper function to get state slug from name
export function getStateSlug(stateName: string): string {
  return stateName.toLowerCase().replace(/\s+/g, "-");
}

// Helper function to get service by slug
export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

// Helper function to get state by slug
export function getStateBySlug(slug: string): StateInfo | undefined {
  return states.find((state) => getStateSlug(state.name) === slug);
}

// Generate phone number with local area code
export function generateLocalPhone(areaCode: string): string {
  return `(${areaCode}) 555-0123`;
}

// Format currency
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Get all cities for a state
export function getCitiesForState(stateSlug: string): CityPage[] {
  const cityPagesDir = path.join(process.cwd(), "city-pages");

  // Check if directory exists
  if (!fs.existsSync(cityPagesDir)) {
    return [];
  }

  const files = fs.readdirSync(cityPagesDir).filter((f) => f.endsWith(".json"));

  return files
    .map((f) => {
      const content = fs.readFileSync(path.join(cityPagesDir, f), "utf-8");
      return JSON.parse(content) as CityPage;
    })
    .filter((city) => city.stateSlug === stateSlug);
}

// Get all city pages
export function getAllCityPages(): CityPage[] {
  const cityPagesDir = path.join(process.cwd(), "city-pages");

  // Check if directory exists
  if (!fs.existsSync(cityPagesDir)) {
    return [];
  }

  const files = fs.readdirSync(cityPagesDir).filter((f) => f.endsWith(".json"));

  return files.map((f) => {
    const content = fs.readFileSync(path.join(cityPagesDir, f), "utf-8");
    return JSON.parse(content) as CityPage;
  });
}

// Get state compliance data
export function getStateCompliance(stateCode: string): StateCompliance | null {
  const filePath = path.join(
    process.cwd(),
    "state-compliance",
    `${stateCode}.json`
  );

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const content = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(content) as StateCompliance;
}

// Get state name from slug
export function getStateNameFromSlug(slug: string): string {
  const stateMap: Record<string, string> = {
    california: "California",
    texas: "Texas",
    washington: "Washington",
  };
  return stateMap[slug] || slug;
}

// Get state code from slug
export function getStateCodeFromSlug(slug: string): string {
  const stateMap: Record<string, string> = {
    california: "CA",
    texas: "TX",
    washington: "WA",
  };
  return stateMap[slug] || "";
}
