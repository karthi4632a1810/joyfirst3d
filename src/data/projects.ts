export type Project = {
  slug: string;
  title: string;
  category: string;
  location: string;
};

// PLACEHOLDER project list — replace with real completed-project details and photography.
export const projects: Project[] = [
  { slug: "corporate-hq-fitout", title: "Corporate HQ Fit-Out", category: "Commercial", location: "Chennai" },
  { slug: "residential-tower-interiors", title: "Residential Tower Interiors", category: "Residential", location: "Bengaluru" },
  { slug: "manufacturing-facility-pmc", title: "Manufacturing Facility PMC", category: "Industrial", location: "Hyderabad" },
  { slug: "retail-flagship-store", title: "Retail Flagship Store", category: "Commercial", location: "Kochi" },
  { slug: "it-park-networking-fas", title: "IT Park Networking & FAS", category: "Commercial", location: "Chennai" },
  { slug: "villa-interior-civil-hvac", title: "Villa Interior, Civil & HVAC", category: "Residential", location: "Coimbatore" },
];
