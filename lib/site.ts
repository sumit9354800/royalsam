/**
 * Single source of truth for business details, imagery and content.
 * Only verified information supplied by the client lives here.
 */

export const site = {
  name: "Royal Sam Interior",
  tagline: "Crafting Spaces. Creating Experiences.",
  phoneDisplay: "+91 92679 76708",
  phoneE164: "+919267976708",
  whatsappNumber: "919267976708",
  serviceArea: "Delhi & Delhi NCR",
  // Set NEXT_PUBLIC_SITE_URL to the live domain before deploying.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  description:
    "Royal Sam Interior is an interior design company in Delhi NCR creating luxury home interiors, modular kitchens, living rooms, bedrooms and complete residential interiors.",
};

export const telLink = `tel:${site.phoneE164}`;

export function whatsappLink(message = "Hello Royal Sam Interior, I would like to discuss an interior design project.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const locations = ["Delhi", "Noida", "Greater Noida", "Ghaziabad", "Gurugram", "Faridabad"];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

/** Client photographs. To add more work, drop files in /public/images and register them here. */
export const photos = {
  kitchen: {
    src: "/images/modular-kitchen.jpg",
    width: 1279,
    height: 1600,
    alt: "Modern modular kitchen with ivory high-gloss cabinets, grey stone backsplash, black chimney and warm LED profile lighting",
  },
  livingWarm: {
    src: "/images/luxury-living-room.jpg",
    width: 1440,
    height: 1920,
    alt: "Luxury living room with curved white TV wall, lit arched niches, oak panelling and a cove-lit false ceiling",
  },
  residence: {
    src: "/images/contemporary-residence.jpg",
    width: 1536,
    height: 2048,
    alt: "Contemporary residential living space with walnut wall storage, layered false ceiling lighting and a city-view window seat",
  },
} as const;

export type PhotoKey = keyof typeof photos;

export type Service = {
  slug: string;
  title: string;
  short: string;
  long: string;
  features: string[];
  photo: PhotoKey;
  focus: string; // point of the photo to frame (x% y%)
  zoom?: number; // >1 zooms into that point for a detail crop
};

export const services: Service[] = [
  {
    slug: "modular-kitchen",
    title: "Modular Kitchen Design",
    short: "Ergonomic layouts, durable finishes and storage planned around the way you cook.",
    long: "We design modular kitchens that balance workflow, storage and finish. Every layout — L-shaped, U-shaped, parallel or island — is planned around the cooking triangle, appliance placement and the materials that suit Indian cooking.",
    features: ["L, U, parallel & island layouts", "Hardware, shutters & countertop selection", "Tall units, pantry & appliance planning", "Under-cabinet and profile lighting"],
    photo: "kitchen",
    focus: "50% 55%",
  },
  {
    slug: "living-room",
    title: "Living Room Interiors",
    short: "Composed, inviting living spaces that set the tone for the whole home.",
    long: "The living room is where a home introduces itself. We bring together furniture layout, wall treatments, lighting and soft furnishings into one calm, considered composition built for both everyday comfort and entertaining.",
    features: ["Furniture layout & seating plans", "Feature walls & panelling", "Lighting design & curtains", "Décor and styling direction"],
    photo: "livingWarm",
    focus: "45% 62%",
    zoom: 1.15,
  },
  {
    slug: "bedroom",
    title: "Bedroom Interior Design",
    short: "Restful bedrooms with tailored storage, soft lighting and quiet detailing.",
    long: "We plan bedrooms as private retreats — a well-proportioned bed wall, wardrobes that fit the room, layered lighting for evening calm and a material palette that feels warm and restful.",
    features: ["Bed back panels & headboards", "Integrated wardrobes & dressers", "Ambient and reading lighting", "Soft, restful material palettes"],
    photo: "livingWarm",
    focus: "86% 62%",
    zoom: 2.3,
  },
  {
    slug: "complete-home",
    title: "Complete Home Interiors",
    short: "End-to-end interiors with one design language from entrance to every room.",
    long: "For new homes and full renovations, we take the entire project from layout to handover — so every room shares the same design language, quality of finish and attention to detail.",
    features: ["Whole-home design concept", "Room-by-room planning", "Coordinated material palette", "Single team from design to handover"],
    photo: "residence",
    focus: "50% 70%",
  },
  {
    slug: "tv-unit-wall",
    title: "TV Unit & Wall Design",
    short: "Statement media walls that combine display, storage and concealed wiring.",
    long: "A TV wall is often the focal point of the room. We design media units with integrated storage, display niches, concealed wiring and lighting so the wall looks finished whether the screen is on or off.",
    features: ["Custom TV panels & consoles", "Display niches with lighting", "Concealed wiring & storage", "Laminate, veneer & PU finishes"],
    photo: "livingWarm",
    focus: "36% 47%",
    zoom: 2.1,
  },
  {
    slug: "false-ceiling-lighting",
    title: "False Ceiling & Lighting",
    short: "Layered ceilings and lighting that shape mood, depth and proportion.",
    long: "Ceilings and light transform how a room feels. We design gypsum false ceilings with cove lighting, profile lights and spotlights, layered so you can move between bright, everyday and evening moods.",
    features: ["Gypsum & POP ceiling design", "Cove, profile & spot lighting", "Layered lighting scenes", "Integration with AC and fixtures"],
    photo: "residence",
    focus: "55% 14%",
    zoom: 1.7,
  },
  {
    slug: "wardrobe-storage",
    title: "Wardrobe & Storage Solutions",
    short: "Made-to-measure wardrobes and storage that keep every room uncluttered.",
    long: "Good storage is the quiet backbone of a beautiful home. We design wardrobes, lofts, shoe units, crockery units and display shelving that use every centimetre while keeping surfaces clean and calm.",
    features: ["Sliding & hinged wardrobes", "Internal organisers & lofts", "Crockery, shoe & utility units", "Open display shelving with lighting"],
    photo: "residence",
    focus: "72% 48%",
    zoom: 2.0,
  },
  {
    slug: "space-planning-furniture",
    title: "Space Planning & Custom Furniture",
    short: "Considered layouts and bespoke furniture sized exactly for your space.",
    long: "Before anything is built, we plan how the space will be used — circulation, sightlines and proportions. Where ready-made pieces don't fit, we design custom furniture that does.",
    features: ["Detailed space & furniture layouts", "Circulation and zoning", "Bespoke tables, consoles & seating", "Window seats and built-ins"],
    photo: "kitchen",
    focus: "82% 78%",
    zoom: 2.0,
  },
];

export type ProjectCategory = "Kitchen" | "Living Room" | "Bedroom" | "Complete Home";
export const projectCategories: ProjectCategory[] = ["Kitchen", "Living Room", "Bedroom", "Complete Home"];

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  label: string;
  description: string;
  highlights: string[];
  photo: PhotoKey;
};

export const projects: Project[] = [
  {
    id: "modern-modular-kitchen",
    title: "Modern Modular Kitchen",
    category: "Kitchen",
    label: "Modular Kitchen",
    description:
      "A compact U-shaped kitchen with a breakfast counter. Ivory high-gloss shutters with dark handles sit against a grey stone backsplash, while open lit shelving and warm toe-kick lighting give the room a soft evening glow.",
    highlights: ["High-gloss ivory shutters", "Breakfast counter with fluted base", "Lit open shelving", "Profile & toe-kick lighting"],
    photo: "kitchen",
  },
  {
    id: "luxury-living-room",
    title: "Luxury Living Room",
    category: "Living Room",
    label: "Living Room Interiors",
    description:
      "A serene, light-filled living room built around a sculpted white TV wall with arched display niches. Oak panelling, a floating console and a soft cove-lit ceiling create warmth without clutter.",
    highlights: ["Curved TV wall with arched niches", "Oak wall panelling", "Floating media console", "Cove-lit false ceiling"],
    photo: "livingWarm",
  },
  {
    id: "contemporary-residential-interiors",
    title: "Contemporary Residential Interiors",
    category: "Complete Home",
    label: "Complete Home Interiors",
    description:
      "A contemporary residence pairing walnut wall storage with crisp white surfaces. A layered false ceiling with linear lighting, a full-height display unit and a window seat overlooking the city complete the space.",
    highlights: ["Walnut wall-to-wall storage", "Layered linear-light ceiling", "Window seat with storage", "Integrated display shelving"],
    photo: "residence",
  },
];

export const whyChooseUs = [
  { title: "Personalized Design Approach", text: "Every design begins with how you live — your routines, your taste and the way you want each room to feel." },
  { title: "Premium Material Selection", text: "We guide you through laminates, veneers, stone, hardware and lighting chosen for beauty and longevity." },
  { title: "Functional & Modern Designs", text: "Contemporary aesthetics that work hard every day, with storage and practicality built in from the start." },
  { title: "Attention to Detail", text: "Edges, alignments, lighting angles and joinery — the small details that make a space feel finished." },
  { title: "Elegant Space Planning", text: "Thoughtful layouts that improve circulation, light and proportion before a single panel is installed." },
  { title: "Dedicated Client Support", text: "A clear point of contact who keeps you informed from the first consultation to final handover." },
];

export const processSteps = [
  { title: "Initial Consultation", text: "We understand your space, requirements, lifestyle and budget." },
  { title: "Space Planning", text: "Measured layouts that define zones, circulation and furniture placement." },
  { title: "Design & Visualization", text: "Design concepts and visuals so you can see the space before it is built." },
  { title: "Material Selection", text: "Finishes, hardware, surfaces and lighting selected together with you." },
  { title: "Execution & Finishing", text: "Careful execution with close attention to quality and detailing." },
  { title: "Final Handover", text: "A thorough walkthrough and a finished home, ready to live in." },
];

export const propertyTypes = ["Apartment / Flat", "Independent House", "Builder Floor", "Villa / Farmhouse", "Penthouse", "Other"];
