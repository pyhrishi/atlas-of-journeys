
export type Continent = 'Europe' | 'North America' | 'South America' | 'Asia' | 'Africa' | 'Oceania' | 'World';

export interface POI {
  id: string;
  name: string;
  description: string;
  coordinates: [number, number]; // [lng, lat]
  type: 'natural' | 'cultural' | 'culinary' | 'architectural';
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  distance: string;
  pois: POI[];
}

export interface Roadtrip {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  continent: Continent;
  country: string;
  heroImage: string;
  duration: number; // days
  distance: number; // km
  vehicleType: string;
  bestSeason: string;
  difficulty: 'Gentle' | 'Moderate' | 'Demanding' | 'Epic';
  overview: string;
  whyItMatters: string;
  roadConditions: string;
  localKnowledge: string;
  culturalConsiderations: string;
  whatTravelersForget: string;
  itinerary: ItineraryDay[];
  routePolyline?: string; // For map rendering
}

export interface Country {
  id: string;
  name: string;
  continent: Continent;
  description: string;
  roadtripCount: number;
}

export interface JourneyBookEntry {
  day: number;
  completed: boolean;
  notes: string;
  photos: string[];
}

export interface JourneyBook {
  id: string;
  roadtripId: string;
  customTitle: string;
  travelDates: {
    start?: string;
    end?: string;
  };
  vehicleUsed: string;
  entries: JourneyBookEntry[];
  createdAt: string;
}
