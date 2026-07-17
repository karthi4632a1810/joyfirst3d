// TEMPORARY stock photography (Unsplash) so the design can be reviewed with real images
// in place instead of gray placeholders. Every ID below was checked to resolve and was
// visually confirmed to match its label before use — replace with real project/team/site
// photography before launch.

function unsplash(id: string, width = 1200, quality = 75) {
  return `https://images.unsplash.com/${id}?w=${width}&q=${quality}&auto=format&fit=crop`;
}

export const heroBackground = unsplash("photo-1497366216548-37526070297c", 1920, 70);

export const aboutSummary = unsplash("photo-1497366754035-f200968a6e72", 1200);
export const whoWeAre = unsplash("photo-1541976590-713941681591", 1200);

export const interiorPhotos = {
  livingRoom1: unsplash("photo-1618221195710-dd6b41faaea6"),
  livingRoom2: unsplash("photo-1600607687939-ce8a6c25118c"),
  livingRoom3: unsplash("photo-1560185127-6ed189bf02f4"),
  kitchen1: unsplash("photo-1556911220-e15b29be8c8f"),
  kitchen2: unsplash("photo-1556909212-d5b604d0c90d"),
  officeCorridor: unsplash("photo-1497366216548-37526070297c"),
  officeGlass: unsplash("photo-1497366754035-f200968a6e72"),
  loungeInterior: unsplash("photo-1524758631624-e2822e304c36"),
  retailStore: unsplash("photo-1441986300917-64674bd600d8"),
  manufacturingLine: unsplash("photo-1567789884554-0b844b597180"),
  buildingExterior: unsplash("photo-1541976590-713941681591"),
  networkingRack: unsplash("photo-1558494949-ef010cbdcc31"),
  electricalWork: unsplash("photo-1621905251189-08b45d6a269e"),
};

export const projectImages: Record<string, string[]> = {
  "corporate-hq-fitout": [
    interiorPhotos.officeGlass,
    interiorPhotos.officeCorridor,
    interiorPhotos.loungeInterior,
    interiorPhotos.buildingExterior,
  ],
  "residential-tower-interiors": [
    interiorPhotos.livingRoom2,
    interiorPhotos.livingRoom1,
    interiorPhotos.kitchen2,
    interiorPhotos.buildingExterior,
  ],
  "manufacturing-facility-pmc": [
    interiorPhotos.manufacturingLine,
    interiorPhotos.buildingExterior,
    interiorPhotos.electricalWork,
    interiorPhotos.officeCorridor,
  ],
  "retail-flagship-store": [
    interiorPhotos.retailStore,
    interiorPhotos.officeGlass,
    interiorPhotos.loungeInterior,
    interiorPhotos.buildingExterior,
  ],
  "it-park-networking-fas": [
    interiorPhotos.networkingRack,
    interiorPhotos.officeCorridor,
    interiorPhotos.electricalWork,
    interiorPhotos.buildingExterior,
  ],
  "villa-interior-civil-hvac": [
    interiorPhotos.livingRoom3,
    interiorPhotos.kitchen1,
    interiorPhotos.livingRoom1,
    interiorPhotos.electricalWork,
  ],
};

export const projectCardImage: Record<string, string> = Object.fromEntries(
  Object.entries(projectImages).map(([slug, images]) => [slug, images[0]]),
);

// TEMPORARY headshots — swap for real team photography.
export const teamPhotos = [
  unsplash("photo-1500648767791-00dcc994a43e", 600),
  unsplash("photo-1573496359142-b8d87734a5a2", 600),
  unsplash("photo-1519085360753-af0119f7cbe7", 600),
  unsplash("photo-1508214751196-bcfd4ca60f91", 600),
];
