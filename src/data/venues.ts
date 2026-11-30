import heroPalace from "@/assets/hero-palace.jpg";
import mandap from "@/assets/venue-mandap.jpg";
import corporate from "@/assets/venue-corporate.jpg";
import rooftop from "@/assets/venue-rooftop.jpg";
import beach from "@/assets/venue-beach.jpg";
import heritage from "@/assets/venue-heritage.jpg";
import garden from "@/assets/venue-garden.jpg";
import banquet from "@/assets/venue-banquet.jpg";
import villa from "@/assets/venue-villa.jpg";

export const images = { heroPalace, mandap, corporate, rooftop, beach, heritage, garden, banquet, villa };

export const EVENT_TYPES = ["Weddings", "Corporate Events", "Private Parties", "Engagements & Celebrations"] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export const LOCATIONS = ["Mumbai", "Pune", "Jaipur", "Goa", "Udaipur"] as const;

export const BUDGET_RANGES = [
  { label: "Any budget", min: 0, max: 0 },
  { label: "Under ₹50,000", min: 0, max: 50000 },
  { label: "₹50,000 – ₹1,50,000", min: 50000, max: 150000 },
  { label: "₹1,50,000 – ₹3,00,000", min: 150000, max: 300000 },
  { label: "₹3,00,000+", min: 300000, max: 0 },
] as const;

export interface Venue {
  id: string;
  name: string;
  location: (typeof LOCATIONS)[number];
  area: string;
  category: string;
  capacity: number;
  minGuests: number;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  eventTypes: EventType[];
  description: string;
  amenities: string[];
  highlights: string[];
  address: string;
  recommended: number;
}

export const venues: Venue[] = [
  {
    id: "rajmahal-palace-jaipur",
    name: "Rajmahal Lake Palace",
    location: "Jaipur",
    area: "Amer Road",
    category: "Heritage Palace",
    capacity: 800,
    minGuests: 100,
    price: 350000,
    rating: 4.9,
    reviews: 214,
    image: heritage,
    gallery: [heritage, heroPalace, mandap, banquet],
    eventTypes: ["Weddings", "Engagements & Celebrations", "Corporate Events"],
    description:
      "A 19th-century lakeside palace with domed pavilions, marble courtyards and sunset terraces reflected in still water. Rajmahal hosts royal-scale weddings with in-house decor, heritage suites for families and a team that has choreographed hundreds of celebrations.",
    amenities: ["Bridal suite", "In-house catering", "Valet parking", "Heritage rooms", "Decor team", "Power backup", "Lakeside terrace", "Live music license"],
    highlights: ["Lake-facing mandap terrace", "48 heritage suites on site", "Sunset baraat procession route"],
    address: "Amer Road, near Man Sagar Lake, Jaipur, Rajasthan",
    recommended: 1,
  },
  {
    id: "the-grand-ballroom-mumbai",
    name: "The Grand Meridian Ballroom",
    location: "Mumbai",
    area: "Worli",
    category: "Luxury Ballroom",
    capacity: 600,
    minGuests: 80,
    price: 280000,
    rating: 4.8,
    reviews: 186,
    image: corporate,
    gallery: [corporate, banquet, rooftop, heroPalace],
    eventTypes: ["Corporate Events", "Weddings", "Engagements & Celebrations"],
    description:
      "A pillarless ballroom with floor-to-ceiling views of the Bandra–Worli Sea Link. Ideal for galas, award nights and elegant receptions, with state-of-the-art AV and a dedicated events concierge.",
    amenities: ["Pillarless hall", "AV & LED wall", "In-house catering", "Valet parking", "Green rooms", "Wi-Fi", "Breakout rooms"],
    highlights: ["Sea Link skyline views", "1,200 sq m pillarless floor", "Dedicated events concierge"],
    address: "Dr Annie Besant Road, Worli, Mumbai, Maharashtra",
    recommended: 2,
  },
  {
    id: "casa-del-mar-goa",
    name: "Casa del Mar Beach Estate",
    location: "Goa",
    area: "Ashwem",
    category: "Beachfront Estate",
    capacity: 250,
    minGuests: 30,
    price: 180000,
    rating: 4.9,
    reviews: 142,
    image: beach,
    gallery: [beach, villa, garden, rooftop],
    eventTypes: ["Weddings", "Engagements & Celebrations", "Private Parties"],
    description:
      "Barefoot luxury on a private stretch of North Goa coastline. Exchange vows beneath a floral arch as the sun sinks into the Arabian Sea, then dance under the palms until late.",
    amenities: ["Private beach", "Floral arch", "Bar service", "Guest villas", "Sound system", "Bonfire area"],
    highlights: ["Sunset ceremony deck", "Private beach access", "Villas for 60 guests"],
    address: "Ashwem Beach, Mandrem, North Goa",
    recommended: 3,
  },
  {
    id: "aurum-rooftop-mumbai",
    name: "Aurum Sky Lounge",
    location: "Mumbai",
    area: "Lower Parel",
    category: "Rooftop Lounge",
    capacity: 150,
    minGuests: 20,
    price: 65000,
    rating: 4.7,
    reviews: 98,
    image: rooftop,
    gallery: [rooftop, villa, banquet, corporate],
    eventTypes: ["Private Parties", "Corporate Events", "Engagements & Celebrations"],
    description:
      "A 32nd-floor open-air lounge with string lights, plush seating and a mixology bar. Made for cocktail evenings, milestone birthdays and intimate launches above the city lights.",
    amenities: ["Signature bar", "DJ console", "Lounge seating", "Valet parking", "Weather cover"],
    highlights: ["360° skyline views", "Custom cocktail menu", "Private elevator access"],
    address: "Senapati Bapat Marg, Lower Parel, Mumbai, Maharashtra",
    recommended: 5,
  },
  {
    id: "willow-gardens-pune",
    name: "Willow Gardens",
    location: "Pune",
    area: "Koregaon Park",
    category: "Garden Lawn",
    capacity: 500,
    minGuests: 50,
    price: 95000,
    rating: 4.8,
    reviews: 167,
    image: garden,
    gallery: [garden, mandap, beach, banquet],
    eventTypes: ["Weddings", "Engagements & Celebrations", "Private Parties"],
    description:
      "Two acres of manicured lawns beneath century-old rain trees, lit by thousands of fairy lights. A serene setting for sangeets, receptions and long-table dinners under the stars.",
    amenities: ["Open lawn", "Fairy lighting", "Catering partners", "Parking for 200", "Changing rooms", "Power backup"],
    highlights: ["Century-old rain trees", "Hill-view sunset lawn", "Flexible outside decorators"],
    address: "North Main Road, Koregaon Park, Pune, Maharashtra",
    recommended: 4,
  },
  {
    id: "velvet-room-pune",
    name: "The Velvet Room",
    location: "Pune",
    area: "Baner",
    category: "Banquet Hall",
    capacity: 80,
    minGuests: 15,
    price: 35000,
    rating: 4.6,
    reviews: 74,
    image: banquet,
    gallery: [banquet, corporate, rooftop, heroPalace],
    eventTypes: ["Private Parties", "Engagements & Celebrations", "Corporate Events"],
    description:
      "An intimate candle-lit dining room in burgundy velvet and gold. Perfect for roka ceremonies, anniversary dinners and executive gatherings that call for quiet elegance.",
    amenities: ["Private dining", "Chef's tasting menu", "Wi-Fi", "Projector", "Valet parking"],
    highlights: ["Chef-curated menus", "Crystal chandelier hall", "Ideal for 15–80 guests"],
    address: "Baner–Pashan Link Road, Baner, Pune, Maharashtra",
    recommended: 7,
  },
  {
    id: "sheesh-mahal-courtyard-udaipur",
    name: "Sheesh Mahal Courtyard",
    location: "Udaipur",
    area: "Lake Pichola",
    category: "Heritage Courtyard",
    capacity: 400,
    minGuests: 60,
    price: 225000,
    rating: 4.9,
    reviews: 121,
    image: mandap,
    gallery: [mandap, heritage, heroPalace, garden],
    eventTypes: ["Weddings", "Engagements & Celebrations"],
    description:
      "A sandstone haveli courtyard framed by jharokhas and chhatris. Its white-floral mandap and soft golden light make for timeless pheras and photographs.",
    amenities: ["Mandap setup", "Heritage rooms", "In-house catering", "Decor team", "Shehnai & dhol artists"],
    highlights: ["Carved sandstone arches", "Golden-hour pheras", "Rooms for 120 guests"],
    address: "Lal Ghat, near Lake Pichola, Udaipur, Rajasthan",
    recommended: 6,
  },
  {
    id: "palm-lantern-villa-goa",
    name: "Palm Lantern Villa",
    location: "Goa",
    area: "Assagao",
    category: "Private Villa",
    capacity: 120,
    minGuests: 10,
    price: 45000,
    rating: 4.7,
    reviews: 63,
    image: villa,
    gallery: [villa, beach, rooftop, garden],
    eventTypes: ["Private Parties", "Engagements & Celebrations", "Corporate Events"],
    description:
      "A tropical Indo-Portuguese villa with an infinity pool, floating lanterns and lush gardens. A hideaway for pool parties, mehendi afternoons and team offsites.",
    amenities: ["Infinity pool", "Private chef", "Bar service", "6 bedrooms", "Sound system"],
    highlights: ["Floating lantern pool", "Sunset deck", "Stay-in for 14 guests"],
    address: "Assagao, Bardez, North Goa",
    recommended: 8,
  },
  {
    id: "amber-durbar-hall-jaipur",
    name: "Amber Durbar Hall",
    location: "Jaipur",
    area: "C-Scheme",
    category: "Palace Ballroom",
    capacity: 700,
    minGuests: 100,
    price: 150000,
    rating: 4.8,
    reviews: 155,
    image: heroPalace,
    gallery: [heroPalace, banquet, heritage, mandap],
    eventTypes: ["Weddings", "Corporate Events", "Engagements & Celebrations"],
    description:
      "A palace durbar hall of scalloped arches, crystal chandeliers and rose-strewn tables opening onto illuminated gardens — grandeur for receptions and gala dinners.",
    amenities: ["Crystal chandeliers", "In-house catering", "Valet parking", "Bridal suite", "Decor team", "Power backup"],
    highlights: ["Scalloped Mughal arches", "Garden-view terrace", "Grand staircase entry"],
    address: "Bhagwan Das Road, C-Scheme, Jaipur, Rajasthan",
    recommended: 2.5,
  },
];

export const getVenue = (id: string) => venues.find((v) => v.id === id);

export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");

export interface VenueFilters {
  q?: string | undefined;
  location?: string | undefined;
  type?: string | undefined;
  guests?: number | undefined;
  min?: number | undefined;
  max?: number | undefined;
  sort?: string | undefined;
}

export function filterVenues(list: Venue[], f: VenueFilters): Venue[] {
  const q = f.q?.trim().toLowerCase() ?? "";
  const out = list.filter((v) => {
    if (q && ![v.name, v.location, v.area, v.category].some((s) => s.toLowerCase().includes(q))) return false;
    if (f.location && v.location !== f.location) return false;
    if (f.type && !v.eventTypes.includes(f.type as EventType)) return false;
    if (f.guests && f.guests > 0 && v.capacity < f.guests) return false;
    if (f.min && f.min > 0 && v.price < f.min) return false;
    if (f.max && f.max > 0 && v.price > f.max) return false;
    return true;
  });
  const sorted = [...out];
  switch (f.sort) {
    case "price-asc": sorted.sort((a, b) => a.price - b.price); break;
    case "price-desc": sorted.sort((a, b) => b.price - a.price); break;
    case "rating": sorted.sort((a, b) => b.rating - a.rating); break;
    default: sorted.sort((a, b) => a.recommended - b.recommended);
  }
  return sorted;
}
