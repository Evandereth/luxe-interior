import {
  amberPenthouse,
  ivoryResidence,
  maisonDoree,
  noirLounge,
  sandHouse,
  image1,
  image2,
  image3,
  image4,
  image5,
  residential,
  furniture,
  commercial,
  light
} from "./imageAssets";

export const links = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/#work" },
  { label: "Process", to: "/#process" },
  { label: "Journal", to: "/#journal" },
  { label: "Contact", to: "/#consultation" },
];

export const projects = [
  { id: 1, title: "The Ivory Residence", meta: "Residential · Lekki, 2026", text: "A calm, light-filled family home in stone, linen and oak.", image: image1 },
  { id: 2, title: "Maison Dorée Suite", meta: "Hospitality · Abuja, 2025", text: "A boutique hotel suite layered in soft sage and brushed brass.", image: image2 },
  { id: 3, title: "Amber Penthouse", meta: "Residential · Victoria Island, 2025", text: "A warm, sculptural penthouse built around evening light.", image: image3 },
  { id: 4, title: "Noir Lounge", meta: "Commercial · Ikoyi, 2024", text: "A members' lounge with rich textures and gentle drama.", image: image4 },
  { id: 5, title: "The Sand House", meta: "Residential · Lekki, 2024", text: "A relaxed coastal home in sand, limewash and timber.", image: image5 },
];

export const services = [
  {
    title: "Residential Design",
    text: "Complete interiors for homes, apartments and villas, shaped around how you actually live.",
    points: ["Concept and material boards", "Space planning and 3D visuals", "Sourcing, build and styling"],
    image: residential,
  },
  {
    title: "Hospitality & Commercial",
    text: "Hotels, lounges and offices designed to feel welcoming, memorable and effortlessly elevated.",
    points: ["Brand-led concept design", "FF&E specification", "On-site project management"],
    image: commercial,
  },
  {
    title: "Bespoke Furniture",
    text: "Statement pieces made once, for one room, by master craftspeople.",
    points: ["Custom furniture and joinery", "Artisan sourcing", "Fitting and installation"],
    image: furniture,
  },
  {
    title: "Lighting & Styling",
    text: "Layered, warm lighting and curated finishing touches that complete the room.",
    points: ["Lighting design schemes", "Art and object curation", "Final styling and handover"],
    image: light,
  },
];

export const steps = [
  { when: "Week 1", title: "Consultation", text: "We learn your lifestyle, taste and budget in a relaxed conversation." },
  { when: "Weeks 2–4", title: "Concept", text: "Material boards, palettes and 3D visuals before anything is built." },
  { when: "Weeks 5–12", title: "Sourcing & Build", text: "Materials, artisans and furnishings sourced and managed for you." },
  { when: "Final week", title: "Reveal", text: "Final styling and a handover that is ready to be lived in." },
];

export const testimonials = [
  { quote: "They understood the home we wanted before we could describe it. Every room feels warm, calm and entirely ours.", by: "Amaka O. · Homeowner, Lekki" },
  { quote: "From concept to handover, the process was effortless and the result exceeded every expectation.", by: "Tunde A. · Hotel owner, Abuja" },
];