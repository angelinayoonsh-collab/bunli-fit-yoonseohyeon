import React from 'react';
import {
  Award,
  Building2,
  ChevronRight,
  Leaf,
  MapPin,
  Recycle,
  Thermometer,
  Trees,
} from 'lucide-react';
import { formatPriceKRW, formatRelativeTime } from '../lib/supabase';
import { Listing, UserProfile } from '../types/bunrifit';
import { SafeImage } from './SafeImage';

interface MyPageScreenProps {
  profile: UserProfile;
  listings: Listing[];
  onSelectListing: (listing: Listing) => void;
  onManageNeighborhood: () => void;
  onOpenCollectionMap: () => void;
  onOpenMarket: () => void;
}

export const MyPageScreen: React.FC<MyPageScreenProps> = ({
  profile,
  listings,
  onSelectListing,
  onManageNeighborhood,
  onOpenCollectionMap,
  onOpenMarket,
}) => {
  const myListings = listings.filter((l) => l.seller_name === profile.nickname);
  const displayListings = myListings.length > 0 ? myListings : listings.slice(0, 2);

  return (
    <div className="flex-1 bg-[#F8FAF9] pb-24">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 pt-5 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-[#0B6E4F] text-white font-extrabold text-xl flex items-center justify-center shadow-sm">
              {profile.nickname.slice(0, 1)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-extrabold text-slate-900">{profile.nickname}</h2>
                <span className="text-xs font-bold text-[#0B6E4F]">
                  {profile.isGuest ? '둘러보기' : '동네인증'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {profile.neighborhood} · {profile.housingType}
              </p>
            </div>
          </div>

          <div className="text-right">
            <div className="flex items-center justify-end gap-1 text-sm font-extrabold text-[#0B6E4F] tabular-nums">
              <Thermometer className="w-4 h-4" />
              {profile.mannerTemp.toFixed(1)}°C
            </div>
            <div className="text-[11px] text-slate-400">순환 온도</div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Eco Circulation Stats Card */}
        <section className="bg-[#0B6E4F] text-white rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#A7F3D0]">
              <Award className="w-4 h-4" />
              나의 에코 순환 리포트
            </div>
            <span className="text-xs text-emerald-100/80">2026년 누적</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-white/12 rounded-2xl p-3">
              <div className="flex items-center gap-1 text-[11px] text-emerald-100 mb-1">
                <Leaf className="w-3.5 h-3.5 text-[#A7F3D0]" />
                순환 포인트
              </div>
              <div className="text-lg font-extrabold tabular-nums">
                {profile.ecoPoints.toLocaleString('ko-KR')}P
              </div>
            </div>

            <div className="bg-white/12 rounded-2xl p-3">
              <div className="flex items-center gap-1 text-[11px] text-emerald-100 mb-1">
                <Recycle className="w-3.5 h-3.5 text-[#A7F3D0]" />
                절감 무게
              </div>
              <div className="text-lg font-extrabold tabular-nums">
                {profile.savedKg.toFixed(1)}kg
              </div>
            </div>

            <div className="bg-white/12 rounded-2xl p-3">
              <div className="flex items-center gap-1 text-[11px] text-emerald-100 mb-1">
                <Trees className="w-3.5 h-3.5 text-[#A7F3D0]" />
                나무 효과
              </div>
              <div className="text-lg font-extrabold tabular-nums">
                {profile.treesPlanted.toFixed(1)}그루
              </div>
            </div>
          </div>
        </section>

        {/* My Shared Listings */}
        <section className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                내가 등록한 나눔 내역
              </h3>
              <p className="text-[11px] text-slate-500">
                {myListings.length > 0
                  ? `총 ${myListings.length}건의 물품을 이웃과 나누고 있어요`
                  : '직접 나눔 글을 올리면 이곳에 실시간으로 기록돼요'}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenMarket}
              className="text-xs font-bold text-[#0B6E4F] hover:underline cursor-pointer"
            >
              글쓰기
            </button>
          </div>

          <div className="space-y-2.5">
            {displayListings.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectListing(item)}
                className="w-full text-left p-2.5 rounded-2xl bg-slate-50 hover:bg-[#E6F4EA]/50 transition-colors flex items-center gap-3 cursor-pointer"
              >
                <SafeImage
                  src={item.image_url}
                  alt={item.title}
                  className="w-14 h-14 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">{item.title}</div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">
                    {item.campus_zone} · {formatRelativeTime(item.created_at)}
                  </div>
                  <div className="text-xs font-extrabold text-[#0B6E4F] tabular-nums mt-0.5">
                    {formatPriceKRW(item.price_krw)}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            ))}
          </div>
        </section>

        {/* Neighborhood & Settings Menu */}
        <section className="bg-white rounded-3xl border border-slate-100 shadow-sm divide-y divide-slate-100 overflow-hidden">
          <button
            type="button"
            onClick={onManageNeighborhood}
            className="w-full min-h-[56px] px-4 py-3 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#E6F4EA] text-[#0B6E4F] flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-sm font-bold text-slate-900">동네 인증 관리</div>
                <div className="text-xs text-slate-500">{profile.neighborhood}</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={onManageNeighborhood}
            className="w-full min-h-[56px] px-4 py-3 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#E6F4EA] text-[#0B6E4F] flex items-center justify-center">
                <Building2 className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-sm font-bold text-slate-900">주거 형태 변경 (배출일 기준)</div>
                <div className="text-xs text-slate-500">{profile.housingType}</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={onOpenCollectionMap}
            className="w-full min-h-[56px] px-4 py-3 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#E6F4EA] text-[#0B6E4F] flex items-center justify-center">
                <Recycle className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-sm font-bold text-slate-900">내 주변 특수 수거함 지도</div>
                <div className="text-xs text-slate-500">폐건전지·소형가전·의류수거함 500m</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
        </section>
      </div>
    </div>
  );
};
