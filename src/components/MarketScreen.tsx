import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Leaf,
  Loader2,
  MapPin,
  MessageCircle,
  Plus,
  Search,
  Sparkles,
  Thermometer,
  X,
} from 'lucide-react';
import { CAMPUS_ZONE_PRESETS, URGENCY_BADGE_PRESETS } from '../data/bunrifitData';
import {
  compressImageFileToDataUrl,
  formatPriceKRW,
  formatRelativeTime,
} from '../lib/supabase';
import {
  Listing,
  ListingCategory,
  NewListingInput,
  ScanAnalysis,
  UserProfile,
} from '../types/bunrifit';
import { SafeImage } from './SafeImage';

export type MarketFilter = '전체' | '무료나눔 0원' | '알뜰판매' | '나눔요청';

interface MarketScreenProps {
  profile: UserProfile;
  listings: Listing[];
  isLoading: boolean;
  selectedListing: Listing | null;
  prefilledCreateData?: { imageUrl: string; analysis: ScanAnalysis } | null;
  onSelectListing: (listing: Listing | null) => void;
  onCreateListing: (input: NewListingInput) => Promise<void>;
  onStartChat: (listing: Listing) => void;
  onClearPrefill: () => void;
}

const FILTER_TABS: MarketFilter[] = ['전체', '무료나눔 0원', '알뜰판매', '나눔요청'];

export const MarketScreen: React.FC<MarketScreenProps> = ({
  profile,
  listings,
  isLoading,
  selectedListing,
  prefilledCreateData,
  onSelectListing,
  onCreateListing,
  onStartChat,
  onClearPrefill,
}) => {
  const [filter, setFilter] = useState<MarketFilter>('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Create form states
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageUrl, setImageUrl] = useState('/src/assets/images/market_tumbler_bottle_1796129692981.jpg');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ListingCategory>('무료나눔');
  const [priceKrw, setPriceKrw] = useState<string>('0');
  const [sellerName, setSellerName] = useState(profile.nickname);
  const [campusZone, setCampusZone] = useState(CAMPUS_ZONE_PRESETS[0]);
  const [urgencyBadge, setUrgencyBadge] = useState(URGENCY_BADGE_PRESETS[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Open prefilled create modal when coming from AI Scan
  useEffect(() => {
    if (prefilledCreateData) {
      setImageUrl(prefilledCreateData.imageUrl);
      setTitle(prefilledCreateData.analysis.suggestedTitle);
      setCategory(prefilledCreateData.analysis.suggestedCategory);
      setPriceKrw(String(prefilledCreateData.analysis.suggestedPrice));
      setUrgencyBadge(prefilledCreateData.analysis.suggestedUrgency);
      setSellerName(profile.nickname);
      setIsCreateOpen(true);
      onClearPrefill();
    }
  }, [prefilledCreateData, onClearPrefill, profile.nickname]);

  const filteredListings = listings.filter((item) => {
    const matchesFilter =
      filter === '전체' ||
      (filter === '무료나눔 0원' && (item.category === '무료나눔' || item.price_krw === 0)) ||
      (filter === '알뜰판매' && item.category === '알뜰판매') ||
      (filter === '나눔요청' && item.category === '나눔요청');

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.campus_zone.toLowerCase().includes(q) ||
      item.seller_name.toLowerCase().includes(q);

    return matchesFilter && matchesSearch;
  });

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFileToDataUrl(file);
      setImageUrl(compressed);
    } catch {
      setFormError('이미지 처리 중 오류가 발생했습니다.');
    }
    e.target.value = '';
  };

  const handleOpenEmptyCreate = () => {
    setImageUrl('/src/assets/images/market_tumbler_bottle_1796129692981.jpg');
    setTitle('');
    setCategory('무료나눔');
    setPriceKrw('0');
    setSellerName(profile.nickname);
    setCampusZone(CAMPUS_ZONE_PRESETS[0]);
    setUrgencyBadge(URGENCY_BADGE_PRESETS[0]);
    setFormError(null);
    setIsCreateOpen(true);
  };

  const handleSubmitListing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError('물품 제목을 입력해 주세요.');
      return;
    }

    setIsSubmitting(true);
    setFormError(null);
    try {
      const numericPrice = category === '무료나눔' ? 0 : Math.max(0, Number(priceKrw) || 0);
      await onCreateListing({
        title: title.trim(),
        price_krw: numericPrice,
        category,
        seller_name: sellerName.trim() || profile.nickname,
        campus_zone: campusZone.trim() || CAMPUS_ZONE_PRESETS[0],
        urgency_badge: urgencyBadge.trim() || URGENCY_BADGE_PRESETS[0],
        image_url: imageUrl,
      });
      setIsCreateOpen(false);
    } catch {
      setFormError('등록에 실패했습니다. 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Screen 9: Listing Detail View (9.in market.jpg)
  if (selectedListing) {
    const shortArea = profile.neighborhood.split(' ').slice(-1)[0] || '용현동';
    return (
      <div className="flex-1 bg-[#F8FAF9] pb-24">
        {/* Top Bar */}
        <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-100 px-4 h-13 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelectListing(null)}
            className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center text-slate-800 cursor-pointer"
            aria-label="목록으로"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="text-sm font-extrabold text-slate-900 truncate max-w-[220px]">
            동네나눔 상세
          </span>
          <span className="text-xs font-semibold text-[#0B6E4F]">{shortArea}</span>
        </div>

        {/* Product Hero Image */}
        <div className="relative aspect-[4/3] bg-slate-100">
          <SafeImage
            src={selectedListing.image_url}
            alt={selectedListing.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4 space-y-4">
          {/* Seller Manner Temp Row */}
          <div className="bg-white rounded-2xl p-3.5 border border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#E6F4EA] text-[#0B6E4F] font-extrabold text-sm flex items-center justify-center">
                {selectedListing.seller_name.slice(0, 1)}
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">{selectedListing.seller_name}</div>
                <div className="text-xs text-slate-500">{shortArea} 인증 이웃</div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-1 text-sm font-extrabold text-[#0B6E4F] tabular-nums">
                <Thermometer className="w-4 h-4" />
                37.8°C
              </div>
              <div className="text-[11px] text-slate-400">매너온도 좋음</div>
            </div>
          </div>

          {/* Title & Price */}
          <div className="bg-white rounded-3xl p-4 border border-slate-100 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0B6E4F]">
              <span>{selectedListing.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedListing.urgency_badge}</span>
            </div>

            <h2 className="text-lg font-extrabold text-slate-900 leading-snug">
              {selectedListing.title}
            </h2>

            <div className="text-xl font-extrabold text-[#0B6E4F] tabular-nums">
              {formatPriceKRW(selectedListing.price_krw)}
            </div>

            <p className="text-xs text-slate-500 leading-relaxed pt-1">
              등록 시간: {formatRelativeTime(selectedListing.created_at)} · 바로 가져가실 수 있도록 깨끗하게 보관 중입니다. 문고리 비대면 거래도 가능합니다.
            </p>
          </div>

          {/* Circular Value Impact */}
          <div className="bg-[#E6F4EA] rounded-3xl p-4">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B6E4F] mb-2.5">
              <Leaf className="w-4 h-4" />
              이 물건을 나누면 생기는 순환 가치 임팩트
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-white/90 rounded-2xl p-3">
                <div className="text-[11px] text-slate-500">탄소 배출 절감</div>
                <div className="text-base font-extrabold text-slate-900 tabular-nums mt-0.5">
                  1.8 kg CO₂e
                </div>
              </div>
              <div className="bg-white/90 rounded-2xl p-3">
                <div className="text-[11px] text-slate-500">소각·매립 폐기물 감소</div>
                <div className="text-base font-extrabold text-slate-900 tabular-nums mt-0.5">
                  0.65 kg
                </div>
              </div>
            </div>
          </div>

          {/* Preferred Meetup Zone */}
          <div className="bg-white rounded-2xl p-4 border border-slate-100">
            <div className="text-xs font-bold text-slate-500 mb-1.5">희망 거래 장소</div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <MapPin className="w-4 h-4 text-[#0B6E4F] shrink-0" />
              <span>{selectedListing.campus_zone}</span>
            </div>
          </div>

          {/* Primary Action */}
          <button
            type="button"
            onClick={() => onStartChat(selectedListing)}
            className="w-full min-h-[52px] rounded-2xl bg-[#0B6E4F] hover:bg-[#095940] text-white font-bold text-base flex items-center justify-center gap-2 shadow-md shadow-[#0B6E4F]/20 active:scale-[0.99] transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" />
            1:1 채팅으로 바로 받기
          </button>
        </div>
      </div>
    );
  }

  // Screen 6: Town Market List
  return (
    <div className="flex-1 bg-[#F8FAF9] pb-28">
      {/* Top Sticky Filter Header */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 pt-3 pb-3 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">우리 동네 순환 마켓</h2>
            <p className="text-xs text-slate-500">
              {profile.neighborhood.split(' ').slice(-1)[0]} 이웃과 나누는 0원·알뜰 물품
            </p>
          </div>
          <span className="text-xs font-bold text-[#0B6E4F] tabular-nums">
            {filteredListings.length}건
          </span>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="물품명, 장소(힐스테이트, 인하대 등) 검색"
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B6E4F]"
          />
        </div>

        {/* Category Segmented Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B6E4F] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Listings Feed */}
      <div className="p-4 space-y-3">
        {isLoading ? (
          <div className="py-16 flex flex-col items-center justify-center text-slate-400 gap-2">
            <Loader2 className="w-6 h-6 animate-spin text-[#0B6E4F]" />
            <span className="text-xs">동네 나눔 피드를 불러오는 중...</span>
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-3xl border border-slate-100 p-6">
            <p className="text-sm font-bold text-slate-700">조건에 맞는 나눔 물품이 없어요</p>
            <p className="text-xs text-slate-400 mt-1">
              첫 번째로 우리 동네에 안 쓰는 물건을 올려보세요!
            </p>
          </div>
        ) : (
          filteredListings.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectListing(item)}
              className="w-full text-left bg-white rounded-2xl p-3 border border-slate-100 shadow-sm hover:border-[#0B6E4F]/40 transition-all flex gap-3.5 cursor-pointer"
            >
              <SafeImage
                src={item.image_url}
                alt={item.title}
                className="w-24 h-24 rounded-xl object-cover shrink-0 bg-slate-100"
              />
              <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0B6E4F] truncate">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.urgency_badge}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug mt-0.5">
                    {item.title}
                  </h3>
                </div>
                <div>
                  <div className="text-xs text-slate-500 truncate mt-1">
                    {item.campus_zone} · {formatRelativeTime(item.created_at)}
                  </div>
                  <div className="flex items-center justify-between mt-1.5">
                    <span
                      className={`text-sm font-extrabold tabular-nums ${
                        item.price_krw === 0 ? 'text-[#0B6E4F]' : 'text-slate-900'
                      }`}
                    >
                      {formatPriceKRW(item.price_krw)}
                    </span>
                    <span className="text-[11px] text-slate-400">{item.seller_name}</span>
                  </div>
                </div>
              </div>
            </button>
          ))
        )}
      </div>

      {/* Bottom Floating CTA */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 pointer-events-none z-30">
        <button
          type="button"
          onClick={handleOpenEmptyCreate}
          className="pointer-events-auto w-full min-h-[48px] rounded-2xl bg-[#0B6E4F] hover:bg-[#095940] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#0B6E4F]/25 active:scale-[0.99] transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <Sparkles className="w-4 h-4 text-[#A7F3D0]" />
          AI로 10초 나눔·판매 글쓰기
        </button>
      </div>

      {/* Create Listing Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-[430px] bg-white rounded-t-3xl max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-slate-900">
                동네나눔 · 알뜰판매 글쓰기
              </h3>
              <button
                type="button"
                onClick={() => setIsCreateOpen(false)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitListing} className="p-5 space-y-4 overflow-y-auto">
              {/* Photo Upload */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">
                  물건 사진 (카메라 촬영 또는 앨범 업로드)
                </label>
                <div className="flex items-center gap-3">
                  <SafeImage
                    src={imageUrl}
                    alt="등록 물품 미리보기"
                    className="w-24 h-24 rounded-2xl object-cover border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 space-y-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full min-h-[44px] px-3 rounded-xl bg-[#E6F4EA] text-[#0B6E4F] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#d5ecdc] cursor-pointer"
                    >
                      <Camera className="w-4 h-4" />
                      직접 사진 찍기 / 파일 선택
                    </button>
                    <p className="text-[11px] text-slate-400">
                      선택한 사진은 즉시 압축되어 마켓 피드에 표시됩니다.
                    </p>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">카테고리</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['무료나눔', '알뜰판매', '나눔요청'] as ListingCategory[]).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setCategory(cat);
                        if (cat === '무료나눔') setPriceKrw('0');
                      }}
                      className={`min-h-[42px] rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        category === cat
                          ? 'bg-[#0B6E4F] border-[#0B6E4F] text-white'
                          : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">제목</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="예: 깨끗이 씻은 유리 밀폐용기 3개 나눔해요"
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0B6E4F]"
                  required
                />
              </div>

              {/* Price & Seller */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    가격 (원)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={category === '무료나눔' ? '0' : priceKrw}
                    disabled={category === '무료나눔'}
                    onChange={(e) => setPriceKrw(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-900 tabular-nums disabled:opacity-60 focus:outline-none focus:border-[#0B6E4F]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    작성자 닉네임
                  </label>
                  <input
                    type="text"
                    value={sellerName}
                    onChange={(e) => setSellerName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0B6E4F]"
                  />
                </div>
              </div>

              {/* Campus Zone */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  희망 나눔·거래 장소
                </label>
                <input
                  type="text"
                  value={campusZone}
                  onChange={(e) => setCampusZone(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 mb-2 focus:outline-none focus:border-[#0B6E4F]"
                />
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                  {CAMPUS_ZONE_PRESETS.map((zone) => (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setCampusZone(zone)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-[11px] font-medium text-slate-600 whitespace-nowrap shrink-0 hover:bg-slate-200 cursor-pointer"
                    >
                      {zone}
                    </button>
                  ))}
                </div>
              </div>

              {/* Urgency Badge */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  상태 / 긴급 안내 문구
                </label>
                <input
                  type="text"
                  value={urgencyBadge}
                  onChange={(e) => setUrgencyBadge(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 mb-2 focus:outline-none focus:border-[#0B6E4F]"
                />
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                  {URGENCY_BADGE_PRESETS.map((badge) => (
                    <button
                      key={badge}
                      type="button"
                      onClick={() => setUrgencyBadge(badge)}
                      className="px-2.5 py-1 rounded-lg bg-[#E6F4EA] text-[11px] font-semibold text-[#0B6E4F] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {badge}
                    </button>
                  ))}
                </div>
              </div>

              {formError && (
                <p className="text-xs font-semibold text-rose-600">{formError}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[52px] rounded-2xl bg-[#0B6E4F] hover:bg-[#095940] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    등록 중...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    동네 마켓에 바로 올리기
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
