export type CategoryType = 'all' | 'resort' | 'europe' | 'asia' | 'flight';

export interface Deal {
  id: string;
  category: 'resort' | 'europe' | 'asia' | 'flight';
  title: string;
  badgeText?: string;
  location: string;
  country: string;
  countryFlag: string;
  rating: number;
  reviewCount: number;
  originalPrice: number;
  salePrice: number;
  discountRate: number;
  image: string;
  inclusions: string[];
  initialSeconds: number;
  isPopular?: boolean;
  highlightTag?: string;
}

export interface SearchFilterState {
  destination: string;
  theme: string;
  period: string;
}

export interface ReservationPayload {
  dealTitle: string;
  name: string;
  contact: string;
  notes: string;
}

export interface CliLogEntry {
  id: string;
  text: string;
  type: 'info' | 'success' | 'cmd' | 'dim';
  time: string;
}
