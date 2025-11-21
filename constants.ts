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
    image: "https://medias.pantherasoftware.net/uploads/26/03072019/100954/silver-cascade.jpg",
    tags: ["WATER", "ENTRY_POINT"]
  },
  {
    id: 2,
    name: "Moir Point",
    description: "The edge of the world. Misty observation deck.",
    image: "https://www.holidify.com/images/cmsuploads/compressed/Moir-Point-38_20180425214418.jpg",
    tags: ["VIEW", "MIST"]
  },
  {
    id: 3,
    name: "Pine Forest",
    description: "Cinematic verticality. Light filtering through needles.",
    image: "https://www.kodaikanalcalltaxi.com/img/kodaikanalplacesread/large/frst.jpg",
    tags: ["FOREST", "VIBE"]
  },
  {
    id: 4,
    name: "Pillar Rocks",
    description: "Three giants standing guard. 122 meters vertical.",
    image: "https://dq1q7qkthxkc0.cloudfront.net/StaticMedia/f2788ec0-7af0-4430-837c-dd8567fa9345.jpg",
    tags: ["ROCKS", "ICON"]
  },
  {
    id: 5,
    name: "Guna Cave",
    description: "Devil's Kitchen. Twisted roots and deep shadows.",
    image: "https://sceneloc8.com/wp-content/uploads/2024/05/nightmare-about-guna-cave-v0-cydvzjqgu5lc1.webp",
    tags: ["DANGER", "ROOTS"]
  },
  {
    id: 6,
    name: "Green Valley",
    description: "Formerly Suicide Point. Don't look down.",
    image: "https://media.istockphoto.com/id/183765619/photo/green-fields-and-mounatins.jpg?s=612x612&w=0&k=20&c=bxHFYIZQdrwkgeKExOPrDG8j_RgLTeCwB3OywWOBv-A=",
    tags: ["HEIGHTS", "EDGE"]
  },
  {
    id: 7,
    name: "The Viewpoint",
    description: "Wide angle lens required. Panoramic data.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/36/be/d5/lake-view-point.jpg?w=1200&h=-1&s=1",
    tags: ["SCOPE", "WIDE"]
  },
  {
    id: 8,
    name: "Kodai Lake",
    description: "The liquid core. Star shaped. Final rendezvous.",
    image: "https://www.clubmahindra.com/blog/media/section_images/shuttersto-8442f818f8902ad.jpg",
    tags: ["LAKE", "CORE"]
  }
];