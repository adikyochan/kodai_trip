export interface Location {
  id: number;
  name: string;
  description: string;
  image: string;
  tags: string[];
}

export interface TripDetails {
  price: number;
  date: string;
  batch: string;
}