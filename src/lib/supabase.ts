import { createClient } from '@supabase/supabase-js';
import { Listing, NewListingInput } from '../types/bunrifit';
import { INITIAL_LISTINGS } from '../data/bunrifitData';

export const SUPABASE_URL = 'https://hdjbeylqhjhtnqfgxeqk.supabase.co';
export const SUPABASE_ANON_KEY = 'https://hdjbeylqhjhtnqfgxeqk.supabase.co';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const LISTING_COLUMNS =
  'id, title, price_krw, category, seller_name, campus_zone, urgency_badge, image_url, created_at';

const LOCAL_STORAGE_KEY = 'bunrifit_listings_cache_v1';

function readLocalListings(): Listing[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Listing[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return INITIAL_LISTINGS;
}

function writeLocalListings(items: Listing[]): void {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore quota errors
  }
}

export async function fetchListings(): Promise<{
  listings: Listing[];
  fromRemote: boolean;
}> {
  try {
    const { data, error } = await supabase
      .from('listings')
      .select(LISTING_COLUMNS)
      .order('created_at', { ascending: false });

    if (!error && Array.isArray(data)) {
      if (data.length > 0) {
        writeLocalListings(data as Listing[]);
        return { listings: data as Listing[], fromRemote: true };
      }
      return { listings: readLocalListings(), fromRemote: true };
    }
  } catch {
    // Fallback cleanly to local listings cache when remote key/RLS rejects
  }

  return { listings: readLocalListings(), fromRemote: false };
}

export async function insertListing(payload: NewListingInput): Promise<{
  listing: Listing;
  fromRemote: boolean;
}> {
  const cleanPayload = {
    title: payload.title.trim(),
    price_krw: Math.max(0, Math.round(Number(payload.price_krw) || 0)),
    category: payload.category,
    seller_name: payload.seller_name.trim() || '용현동 이웃',
    campus_zone: payload.campus_zone.trim() || '용현동 힐스테이트 301동 앞 분리수거장',
    urgency_badge: payload.urgency_badge.trim() || 'AI 상태 양호 인증',
    image_url: payload.image_url,
  };

  try {
    const { data, error } = await supabase
      .from('listings')
      .insert([cleanPayload])
      .select(LISTING_COLUMNS)
      .single();

    if (!error && data) {
      const created = data as Listing;
      const current = readLocalListings();
      writeLocalListings([created, ...current.filter((item) => item.id !== created.id)]);
      return { listing: created, fromRemote: true };
    }
  } catch {
    // Fallback cleanly to local store so UI stays instant
  }

  const localCreated: Listing = {
    id: Date.now(),
    ...cleanPayload,
    created_at: new Date().toISOString(),
  };
  const current = readLocalListings();
  writeLocalListings([localCreated, ...current]);
  return { listing: localCreated, fromRemote: false };
}

export function formatPriceKRW(priceKrw: number): string {
  if (priceKrw === 0) {
    return '무료나눔 0원';
  }
  return `${priceKrw.toLocaleString('ko-KR')}원`;
}

export function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const minutes = Math.max(1, Math.floor(diffMs / 60000));
  if (minutes < 60) {
    return `${minutes}분 전`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours}시간 전`;
  }
  const days = Math.floor(hours / 24);
  return `${days}일 전`;
}

export function compressImageFileToDataUrl(file: File, maxWidth = 720): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = () => reject(new Error('이미지 로드에 실패했습니다.'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('파일을 읽을 수 없습니다.'));
    reader.readAsDataURL(file);
  });
}
