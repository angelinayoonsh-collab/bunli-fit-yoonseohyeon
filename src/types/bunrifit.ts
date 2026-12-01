export type TabId = 'home' | 'market' | 'scan' | 'calendar' | 'mypage';

export type AuthStage = 'login' | 'onboarding' | 'app';

export type HousingType = '아파트·오피스텔' | '빌라·단독·원룸';

export type ListingCategory = '무료나눔' | '알뜰판매' | '나눔요청';

export interface Listing {
  id: number;
  title: string;
  price_krw: number;
  category: string;
  seller_name: string;
  campus_zone: string;
  urgency_badge: string;
  image_url: string;
  created_at: string;
}

export interface NewListingInput {
  title: string;
  price_krw: number;
  category: string;
  seller_name: string;
  campus_zone: string;
  urgency_badge: string;
  image_url: string;
}

export interface ScanStep {
  step: number;
  title: string;
  detail: string;
}

export interface ScanAnalysis {
  id: string;
  itemName: string;
  categoryBadge: string;
  disposalMethod: string;
  canShareOnMarket: boolean;
  suggestedTitle: string;
  suggestedCategory: ListingCategory;
  suggestedPrice: number;
  suggestedUrgency: string;
  carbonSavedKg: number;
  steps: ScanStep[];
  cautionNote: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'neighbor' | 'system';
  text: string;
  time: string;
  appointmentCard?: {
    dateLabel: string;
    timeLabel: string;
    location: string;
    method: string;
    confirmed: boolean;
  };
}

export type WasteType = 'recycle' | 'food' | 'general' | 'bulky';

export interface CalendarDayPick {
  day: number;
  weekday: string;
  types: WasteType[];
  todayPickTitle: string;
  todayPickItems: string[];
  disposalWindow: string;
  tip: string;
}

export type BinCategory = '전체' | '폐건전지·형광등' | '소형가전' | '의류수거함';

export interface CollectionBin {
  id: string;
  name: string;
  category: Exclude<BinCategory, '전체'>;
  distanceMeters: number;
  walkMinutes: number;
  address: string;
  hours: string;
  acceptedItems: string[];
  xPercent: number;
  yPercent: number;
  directions: string[];
}

export interface UserProfile {
  nickname: string;
  neighborhood: string;
  housingType: HousingType;
  mannerTemp: number;
  ecoPoints: number;
  savedKg: number;
  treesPlanted: number;
  isGuest: boolean;
}
