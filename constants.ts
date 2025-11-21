import { Location, TripDetails } from './types';

export const TRIP_DETAILS: TripDetails = {
  price: 1900,
  date: "NOV 27 - 29",
  batch: "CS01"
};

export const GOOGLE_FORM_URL = "https://forms.google.com/your-form-id-here"; // Replace with actual link

export const LOCATIONS: Location[] = [
  {
    id: 1,
    name: "Silver Cascade",
    description: "First contact. 180ft drop. Pure power.",
    image: "https://images.unsplash.com/photo-1624963660874-046877329203?q=80&w=1000&auto=format&fit=crop",
    tags: ["WATER", "ENTRY_POINT"]
  },
  {
    id: 2,
    name: "Moir Point",
    description: "The edge of the world. Misty observation deck.",
    image: "https://images.unsplash.com/photo-1624526268659-a3d99920e321?q=80&w=1000&auto=format&fit=crop",
    tags: ["VIEW", "MIST"]
  },
  {
    id: 3,
    name: "Pine Forest",
    description: "Cinematic verticality. Light filtering through needles.",
    image: "https://images.unsplash.com/photo-1605218427368-2533c963263e?q=80&w=1000&auto=format&fit=crop",
    tags: ["FOREST", "VIBE"]
  },
  {
    id: 4,
    name: "Pillar Rocks",
    description: "Three giants standing guard. 122 meters vertical.",
    image: "https://images.unsplash.com/photo-1504234377788-7526064d14ba?q=80&w=1000&auto=format&fit=crop",
    tags: ["ROCKS", "ICON"]
  },
  {
    id: 5,
    name: "Guna Cave",
    description: "Devil's Kitchen. Twisted roots and deep shadows.",
    image: "https://images.unsplash.com/photo-1470116945706-e6bf5d5a53ca?q=80&w=1000&auto=format&fit=crop",
    tags: ["DANGER", "ROOTS"]
  },
  {
    id: 6,
    name: "Green Valley",
    description: "Formerly Suicide Point. Don't look down.",
    image: "https://images.unsplash.com/photo-1580231870572-7096832dc481?q=80&w=1000&auto=format&fit=crop",
    tags: ["HEIGHTS", "EDGE"]
  },
  {
    id: 7,
    name: "The Viewpoint",
    description: "Wide angle lens required. Panoramic data.",
    image: "https://images.unsplash.com/photo-1536694780338-2446a4d68136?q=80&w=1000&auto=format&fit=crop",
    tags: ["SCOPE", "WIDE"]
  },
  {
    id: 8,
    name: "Kodai Lake",
    description: "The liquid core. Star shaped. Final rendezvous.",
    image: "https://images.unsplash.com/photo-1597040663698-2e6345b49651?q=80&w=1000&auto=format&fit=crop",
    tags: ["LAKE", "CORE"]
  }
];