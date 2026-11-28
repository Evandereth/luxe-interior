import { HouseIcon, BriefcaseIcon, HotelIcon, LotusIcon, BagIcon } from "../components/Icons";
import {
  amberPenthouse,
  ivoryResidence,
  maisonDoree,
  image2,
  image3,
  sienna, ciel, trattoria, serein, bhmag, amber
} from "../imageAssets";

export const audiences = [
  { title: "Residential Clients", text: "Private homes, apartments and villas.", image: ivoryResidence, icon: HouseIcon },
  { title: "Commercial Brands", text: "Offices and brand spaces that perform.", image: image3, icon: BriefcaseIcon },
  { title: "Hospitality Spaces", text: "Hotels, lounges and restaurants.", image: maisonDoree, icon: HotelIcon },
  { title: "Wellness Environments", text: "Calm spaces for spas and clinics.", image: image2, icon: LotusIcon },
  { title: "Retail Spaces", text: "Boutiques designed to be remembered.", image: amberPenthouse, icon: BagIcon },
];

// Order matters: see the span classes in GalleryBento
export const gallery = [
  { src: sienna, alt: "Project Sienna" },
  { src: ciel, alt: "Project Ciel" },
  { src: trattoria, alt: "Trattoria Amici" },
  { src: serein, alt: "Project Serein" },
  { src: bhmag, alt: "BH Magnificent" },
  { src: amber, alt: "Project Amber" },
];

export const values = [
  { title: "Excellence", text: "Uncompromising quality in every detail." },
  { title: "Creativity", text: "Original ideas shaped around you." },
  { title: "Attention to Detail", text: "Nothing is left to chance." },
  { title: "Functionality", text: "Beautiful spaces that work hard." },
  { title: "Client Experience", text: "A calm, guided journey from start to finish." },
  { title: "Timeless Design", text: "Interiors that stay relevant for years." },
];

export const process = [
  { title: "Initial Consultation", text: "We listen to your vision, lifestyle and budget." },
  { title: "Concept Development", text: "Mood boards and a clear design direction." },
  { title: "Design Development", text: "Layouts, materials and 3D visuals refined together." },
  { title: "Technical Documentation", text: "Detailed drawings and specifications for the build." },
  { title: "Project Execution", text: "Sourcing, coordination and on-site supervision." },
  { title: "Styling & Final Reveal", text: "The finishing touches, then a space ready to live in." },
];

export const why = [
  "Creative Design Solutions",
  "Value Driven Design",
  "Client-Centered Collaboration",
  "Commitment to Excellence",
];

export const clients = [
  { quote: "They understood the home we wanted before we could describe it. Every room feels warm, calm and entirely ours.", by: "Amaka O. · Homeowner, Lekki" },
  { quote: "From concept to handover, the process was effortless and the result exceeded every expectation.", by: "Tunde A. · Hotel owner, Abuja" },
  { quote: "Our new lounge became the talking point of the neighbourhood within weeks of opening.", by: "Ngozi E. · Restaurateur, Ikoyi" },
];