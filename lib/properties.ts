export type Property = {
  id: string;
  slug: string;
  title: string;
  location: string;
  priceUSD: number;
  priceKSh: number;
  bedrooms: number[];
  sizeSqm: number;
  amenities: string[];
  paymentPlan?: string;
  images: string[];
  featured: boolean;
  status: "available" | "selling-fast" | "sold-out";
};

export const EXCHANGE_RATE = 130;

export const properties: Property[] = [
  {
    id: "prop-001",
    slug: "the-oak-residences-kilimani",
    title: "The Oak Residences",
    location: "Kilimani, Nairobi",
    priceUSD: 150000,
    priceKSh: 150000 * EXCHANGE_RATE,
    bedrooms: [1, 2, 3],
    sizeSqm: 85,
    amenities: ["Swimming Pool", "Fully Equipped Gym", "24/7 Security", "Borehole", "Backup Generator", "High-speed Elevators"],
    paymentPlan: "20% down payment, balance over 24 months",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    featured: true,
    status: "selling-fast"
  },
  {
    id: "prop-002",
    slug: "westlands-aurora-tower",
    title: "Aurora Tower",
    location: "Westlands, Nairobi",
    priceUSD: 210000,
    priceKSh: 210000 * EXCHANGE_RATE,
    bedrooms: [2, 3, 4],
    sizeSqm: 120,
    amenities: ["Rooftop Pool", "Gym", "Smart Home Tech", "Concierge Service", "DSQ", "Borehole"],
    paymentPlan: "30% deposit, 34-month payment plan",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    featured: true,
    status: "available"
  },
  {
    id: "prop-003",
    slug: "ocean-breeze-villas-mombasa",
    title: "Ocean Breeze Villas",
    location: "Nyali, Mombasa",
    priceUSD: 350000,
    priceKSh: 350000 * EXCHANGE_RATE,
    bedrooms: [4, 5],
    sizeSqm: 300,
    amenities: ["Private Beach Access", "Private Pool", "Landscaped Gardens", "DSQ", "Security", "Solar Water Heating"],
    paymentPlan: "20% deposit, balance on completion",
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    featured: true,
    status: "available"
  },
  {
    id: "prop-004",
    slug: "kileleshwa-serenity-apartments",
    title: "Serenity Apartments",
    location: "Kileleshwa, Nairobi",
    priceUSD: 185000,
    priceKSh: 185000 * EXCHANGE_RATE,
    bedrooms: [2, 3],
    sizeSqm: 145,
    amenities: ["Gym", "Kids Play Area", "Backup Generator", "Borehole", "CCTV", "DSQ"],
    paymentPlan: "10% booking, 15% on agreement, balance over 18 months",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    featured: false,
    status: "selling-fast"
  },
  {
    id: "prop-005",
    slug: "kiambu-golf-estate",
    title: "Kiambu Golf Estate",
    location: "Kiambu",
    priceUSD: 420000,
    priceKSh: 420000 * EXCHANGE_RATE,
    bedrooms: [4, 5],
    sizeSqm: 380,
    amenities: ["Golf Course Access", "Clubhouse", "Gated Community", "DSQ", "Borehole", "24/7 Security"],
    paymentPlan: "Mortgage available or 30% down payment",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    featured: true,
    status: "available"
  },
  {
    id: "prop-006",
    slug: "eastern-bypass-commercial-hub",
    title: "Eastern Bypass Commercial Hub",
    location: "Eastern Bypass, Nairobi",
    priceUSD: 95000,
    priceKSh: 95000 * EXCHANGE_RATE,
    bedrooms: [0],
    sizeSqm: 50,
    amenities: ["Ample Parking", "High-speed Internet", "Security", "Backup Generator", "Borehole"],
    paymentPlan: "20% down payment, 12 months installment",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    featured: false,
    status: "sold-out"
  }
];

export function getFeaturedProperties() {
  return properties.filter(p => p.featured);
}

export function getPropertyBySlug(slug: string) {
  return properties.find(p => p.slug === slug);
}

export function getAllLocations() {
  const locations = new Set(properties.map(p => {
    // Extract base location if there's a comma
    if (p.location.includes(", ")) {
      return p.location.split(", ")[1];
    }
    return p.location;
  }));
  return Array.from(locations);
}
