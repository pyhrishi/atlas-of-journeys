import { Roadtrip, Country } from '../types';

export const COUNTRIES: Country[] = [
  {
    id: 'italy',
    name: 'Italy',
    continent: 'Europe',
    description: 'A landscape defined by history, from the alpine peaks of the Dolomites to the sun-drenched coasts of Amalfi.',
    roadtripCount: 5
  },
  {
    id: 'usa',
    name: 'United States',
    continent: 'North America',
    description: 'The spiritual home of the road trip, offering vast expanses of desert, rugged coastlines, and iconic highways.',
    roadtripCount: 5
  },
  {
    id: 'japan',
    name: 'Japan',
    continent: 'Asia',
    description: 'An archipelago of contrasts, where ancient pilgrimage routes meet futuristic infrastructure and volcanic beauty.',
    roadtripCount: 5
  }
];

export const ROADTRIPS: Roadtrip[] = [
  {
    id: '1',
    slug: 'amalfi-coast-drive',
    title: 'The Amalfi Ribbon',
    subtitle: 'From Sorrento to Salerno along the Tyrrhenian Sea',
    continent: 'Europe',
    country: 'Italy',
    heroImage: 'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&q=80&w=2000',
    duration: 4,
    distance: 50,
    vehicleType: 'Convertible or Classic Spider',
    bestSeason: 'Late Spring or Early Autumn',
    difficulty: 'Moderate',
    overview: 'The Costiera Amalfitana is widely considered the most beautiful stretch of coastline in Europe. This journey navigates the narrow, winding road carved into the cliffs.',
    whyItMatters: 'It represents the pinnacle of Mediterranean glamour and engineering audacity.',
    roadConditions: 'Narrow, winding, and often congested. Requires confident driving.',
    localKnowledge: 'Start your drive at dawn to avoid the tour buses and witness the golden light hitting the pastel villages.',
    culturalConsiderations: 'Respect the local pace of life; "La Dolce Vita" is not a rush.',
    whatTravelersForget: 'Comfortable walking shoes for the thousands of stone steps in Positano.',
    itinerary: [
      {
        day: 1,
        title: 'Sorrento to Positano',
        description: 'Begin in the lemon groves of Sorrento and navigate the first dramatic bends to the vertical village of Positano.',
        distance: '15km',
        pois: [
          { id: 'p1', name: 'Marina Grande', description: 'Traditional fishing harbor', coordinates: [14.37, 40.63], type: 'cultural' }
        ]
      },
      {
        day: 2,
        title: 'Positano to Amalfi',
        description: 'The heart of the coast. Stop at the Emerald Grotto and cross the Furore Fjord.',
        distance: '18km',
        pois: [
          { id: 'p2', name: 'Fiordo di Furore', description: 'A hidden beach under a bridge', coordinates: [14.55, 40.61], type: 'natural' }
        ]
      }
    ],
    routePolyline: JSON.stringify([
      [14.37, 40.63],
      [14.40, 40.62],
      [14.45, 40.61],
      [14.48, 40.63],
      [14.55, 40.61]
    ])
  },
  {
    id: '2',
    slug: 'hokkaido-scenic-byway',
    title: 'The Northern Frontier',
    subtitle: 'Traversing the volcanic wilds of Hokkaido',
    continent: 'Asia',
    country: 'Japan',
    heroImage: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&q=80&w=2000',
    duration: 7,
    distance: 450,
    vehicleType: '4WD SUV',
    bestSeason: 'Summer for greenery or Winter for drift ice',
    difficulty: 'Moderate',
    overview: 'Hokkaido offers a scale of wilderness unseen in the rest of Japan. This route takes you through national parks and along the Sea of Okhotsk.',
    whyItMatters: 'It is a journey into Japan\'s last true wilderness.',
    roadConditions: 'Excellent infrastructure, but watch for wildlife (Ezo deer) and winter snow.',
    localKnowledge: 'The seafood in small coastal towns is world-class and significantly cheaper than in Sapporo.',
    culturalConsiderations: 'Learn basic Ainu history; this land has deep indigenous roots.',
    whatTravelersForget: 'An international driving permit is strictly required in Japan.',
    itinerary: [
      {
        day: 1,
        title: 'Sapporo to Furano',
        description: 'Drive through rolling hills and lavender fields.',
        distance: '115km',
        pois: []
      }
    ],
    routePolyline: JSON.stringify([
      [141.35, 43.06],
      [141.80, 43.20],
      [142.38, 43.34]
    ])
  },
  {
    id: '3',
    slug: 'pacific-coast-highway',
    title: 'The Edge of the Continent',
    subtitle: 'California Highway 1 through Big Sur',
    continent: 'North America',
    country: 'United States',
    heroImage: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=2000',
    duration: 5,
    distance: 730,
    vehicleType: 'American Muscle or Luxury Sedan',
    bestSeason: 'September to November',
    difficulty: 'Moderate',
    overview: 'The ultimate American road trip. High cliffs, redwood forests, and the crashing Pacific Ocean.',
    whyItMatters: 'It is the quintessential journey of western expansion and freedom.',
    roadConditions: 'Prone to landslides; always check for closures in the Big Sur section.',
    localKnowledge: 'Stop at Nepenthe for a drink at sunset; the view is unparalleled.',
    culturalConsiderations: 'Support local artisans in the small coastal communities.',
    whatTravelersForget: 'Layers. The coastal fog can drop temperatures by 20 degrees in minutes.',
    itinerary: [
      {
        day: 1,
        title: 'San Francisco to Monterey',
        description: 'Cross the Golden Gate and head south through Half Moon Bay.',
        distance: '190km',
        pois: []
      }
    ],
    routePolyline: JSON.stringify([
      [-122.41, 37.77],
      [-122.45, 37.50],
      [-121.89, 36.60]
    ])
  },
  {
    id: 'world-1',
    slug: 'silk-road-modern',
    title: 'The Silk Road Echo',
    subtitle: 'A transcontinental odyssey from Istanbul to Samarkand',
    continent: 'World',
    country: 'Multi-Country',
    heroImage: 'https://images.unsplash.com/photo-1523544261025-3159599b1fc3?auto=format&fit=crop&q=80&w=2000',
    duration: 30,
    distance: 4500,
    vehicleType: 'Expedition-grade 4x4',
    bestSeason: 'Autumn',
    difficulty: 'Epic',
    overview: 'The legendary trade route that connected East and West for centuries.',
    whyItMatters: 'It is the ultimate test of endurance and cultural immersion.',
    roadConditions: 'Varies from modern highways to unpaved mountain passes.',
    localKnowledge: 'Patience at border crossings is your most valuable asset.',
    culturalConsiderations: 'Modest dress and respect for local customs are essential.',
    whatTravelersForget: 'Multiple physical copies of your passport and visas.',
    itinerary: [
      {
        day: 1,
        title: 'Istanbul Arrival',
        description: 'Prepare the vehicle and soak in the Bosphorus air.',
        distance: '0km',
        pois: []
      }
    ],
    routePolyline: JSON.stringify([
      [28.97, 41.00],
      [32.85, 39.93],
      [44.78, 41.71],
      [66.97, 39.65]
    ])
  }
];
