export interface WatchSpot {
  mile: number;
  name: string;
  address: string;
  googleMapsLink: string;
  description: string;
  arriveBufferMinutes: number;
}

export interface StreetClosures {
  full: { street: string; time: string }[];
  rolling: { street: string; time: string }[];
  closureStart: string;
  closureEnd: string;
  mapPdfLink?: string;
  googleMapsRouteLink?: string;
}

export interface WeatherData {
  icon: string;
  temp: number;
  high: number;
  low: number;
  wind: string;
  rainPct: number;
  whatToWear: string;
}

export interface VideoFAQItem {
  question: string;
  duration: string;
  videoUrl?: string;
}

export interface FunFact {
  title: string;
  description: string;
}

export interface NotableRunner {
  name: string;
  context: string;
  bib: string;
}

export interface AfterRaceSpot {
  name: string;
  description: string;
  detail: string;
}

export interface ShopProduct {
  name: string;
  description: string;
  price: string;
  badge?: string;
  url: string;
  image?: string;
}

export interface Partner {
  name: string;
  role: string;
}

export interface RaceData {
  raceName: string;
  slug: string;
  raceDate: string;
  startTime: string;
  courseDistance: string;
  hasHalfMarathon: boolean;
  timeLimitHours: number;

  weather: WeatherData;

  watchSpots: WatchSpot[];

  streetClosures: StreetClosures;

  trackingAppName: string;
  trackingAppLink: string;

  videoFAQ: VideoFAQItem[];

  funFacts: FunFact[];

  notableRunners: NotableRunner[];

  afterSpots: AfterRaceSpot[];

  products: ShopProduct[];

  partners: Partner[];
}
