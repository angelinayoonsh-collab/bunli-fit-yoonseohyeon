import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Image as ImageIcon,
  MapPin,
  Moon,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { RECYCLING_QUIZZES } from '../data/bunrifitData';
import { formatPriceKRW, formatRelativeTime } from '../lib/supabase';
import { Listing, UserProfile } from '../types/bunrifit';
import { SafeImage } from './SafeImage';

interface HomeScreenProps {
  profile: UserProfile;
  listings: Listing[];
  onStartCameraScan: () => void;
  onUploadPhotoForScan: (file: File) => void;
  onOpenMarket: () => void;
  onSelectListing: (listing: Listing) => void;
  onOpenCollectionMap: () => void;
  onOpenCalendar: () => void;
  onChangeNeighborhood: () => void;
  onEarnQuizPoints: (points: number) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  profile,
  listings,
  onStartCameraScan,
  onUploadPhotoForScan,
  onOpenMarket,
  onSelectListing,
  onOpenCollectionMap,
  onOpenCalendar,
  onChangeNeighborhood,
  onEarnQuizPoints,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answeredQuizIds, setAnsweredQuizIds] = useState<number[]>([]);

  const currentQuiz = RECYCLING_QUIZZES[quizIndex % RECYCLING_QUIZZES.length];
  const shortArea = profile.neighborhood.split(' ').slice(-1)[0] || '용현동';
  const featuredListings = listings.slice(0, 4);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadPhotoForScan(file);
    }
    e.target.value = '';
  };

  const handleSelectQuizOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQuiz.correctIndex && !answeredQuizIds.includes(currentQuiz.id)) {
      setAnsweredQuizIds((prev) => [...prev, currentQuiz.id]);
      onEarnQuizPoints(currentQuiz.points);
    }
  };

  const handleNextQuiz = () => {
    setSelectedOption(null);
    setQuizIndex((prev) => prev + 1);
  };

  return (
    <div className="px-4 pt-3 pb-24 space-y-5">
      {/* Location & Today Night Disposal Banner */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onChangeNeighborhood}
          className="min-h-[40px] flex items-center gap-1.5 text-left group cursor-pointer"
        >
          <MapPin className="w-4 h-4 text-[#0B6E4F] shrink-0" />
          <span className="text-base font-extrabold text-slate-900 group-hover:text-[#0B6E4F] transition-colors">
            {shortArea}
          </span>
          <span className="text-xs text-slate-400">·</span>
          <span className="text-xs font-medium text-slate-500">{profile.housingType}</span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>

        <button
          type="button"
          onClick={onOpenCollectionMap}
          className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#E6F4EA] text-[#0B6E4F] text-xs font-bold flex items-center gap-1 hover:bg-[#d6eedc] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <MapPin className="w-3.5 h-3.5" />
          수거함 지도
        </button>
      </div>

      {/* Night Disposal Notice Banner */}
      <button
        type="button"
        onClick={onOpenCalendar}
        className="w-full text-left bg-[#0B6E4F] text-white rounded-2xl p-4 shadow-sm hover:bg-[#095940] transition-colors cursor-pointer"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#A7F3D0] mb-1">
              <Moon className="w-3.5 h-3.5" />
              <span>오늘 밤 배출일 안내 · 20:00 ~ 24:00</span>
            </div>
            <p className="text-[15px] font-bold leading-snug">
              투명페트병 · 플라스틱 · 음식물 배출일
            </p>
            <p className="text-xs text-emerald-100/90 mt-1">
              라벨 제거 &amp; 세척 후 {profile.housingType === '아파트·오피스텔' ? '단지 분리수거장' : '문 앞'} 배출
            </p>
          </div>
          <span className="text-xs font-semibold text-[#A7F3D0] flex items-center gap-0.5 shrink-0 mt-0.5">
            달력 <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </button>

      {/* Primary AI Scan Action Card */}
      <section className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              이거 어떻게 버릴지 헷갈리나요?
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              사진만 찍으면 AI가 분리배출법과 나눔 가능 여부를 바로 알려드려요
            </p>
          </div>
          <Sparkles className="w-5 h-5 text-[#0B6E4F] shrink-0" />
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          <button
            type="button"
            onClick={onStartCameraScan}
            className="w-full min-h-[52px] rounded-2xl bg-[#0B6E4F] hover:bg-[#095940] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.99] cursor-pointer"
          >
            <Camera className="w-5 h-5" />
            카메라로 쓰레기·물건 찍기
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full min-h-[48px] rounded-2xl bg-[#E6F4EA] hover:bg-[#d7eedd] text-[#0B6E4F] font-bold text-sm flex items-center justify-center gap-2 transition-colors active:scale-[0.99] cursor-pointer"
          >
            <ImageIcon className="w-4 h-4" />
            앨범에서 사진 불러오기
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </section>

      {/* Confusing Recycling Quiz */}
      <section className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-[#0B6E4F]" />
            <h3 className="text-sm font-extrabold text-slate-900">자주 헷갈리는 분리배출 퀴즈</h3>
          </div>
          <span className="text-xs font-bold text-[#0B6E4F] tabular-nums">
            정답 시 +{currentQuiz.points}P
          </span>
        </div>

        <p className="text-[14px] font-semibold text-slate-800 leading-snug mb-3">
          Q. {currentQuiz.question}
        </p>

        <div className="space-y-2">
          {currentQuiz.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQuiz.correctIndex;
            let style = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';
            if (selectedOption !== null) {
              if (isCorrect) {
                style = 'bg-[#E6F4EA] border-[#0B6E4F] text-[#0B6E4F] font-bold';
              } else if (isSelected) {
                style = 'bg-rose-50 border-rose-300 text-rose-700';
              } else {
                style = 'bg-slate-50 border-slate-100 text-slate-400';
              }
            }

            return (
              <button
                key={option}
                type="button"
                onClick={() => handleSelectQuizOption(idx)}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${style}`}
              >
                <span>{option}</span>
                {selectedOption !== null && isCorrect && (
                  <CheckCircle2 className="w-4 h-4 text-[#0B6E4F] shrink-0" />
                )}
                {selectedOption !== null && isSelected && !isCorrect && (
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {selectedOption !== null && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-start justify-between gap-3">
            <p className="text-xs text-slate-600 leading-relaxed flex-1">
              {currentQuiz.explanation}
            </p>
            <button
              type="button"
              onClick={handleNextQuiz}
              className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold shrink-0 cursor-pointer"
            >
              다음 퀴즈
            </button>
          </div>
        )}
      </section>

      {/* Penalty Warning Banner */}
      <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-3.5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs leading-relaxed">
          <div className="font-bold text-amber-950">과태료 주의 · 혼합배출 및 배출시간 미준수</div>
          <p className="text-amber-800 mt-0.5">
            오염된 배달용기·영수증 혼합배출 및 지정 시간 외 배출 시 지자체 기준 최대 10~30만 원의 과태료가 부과될 수 있어요.
          </p>
        </div>
      </div>

      {/* Real-time Neighborhood Sharing Feed */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              버리기 아까운 동네 나눔
            </h3>
            <p className="text-xs text-slate-500">
              {shortArea} 이웃들이 방금 올린 순환 물품
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenMarket}
            className="min-h-[36px] text-xs font-bold text-[#0B6E4F] flex items-center gap-1 hover:underline cursor-pointer"
          >
            전체보기 <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          {featuredListings.map((item) => (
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
                  <div className="text-[11px] font-semibold text-[#0B6E4F] truncate">
                    {item.urgency_badge}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug mt-0.5">
                    {item.title}
                  </h4>
                </div>
                <div>
                  <div className="text-xs text-slate-500 truncate mt-1">
                    {item.campus_zone} · {formatRelativeTime(item.created_at)}
                  </div>
                  <div className="flex items-center justify-between mt-1.5">
                    <span
                      className={`text-xs font-extrabold tabular-nums ${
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
          ))}
        </div>
      </section>
    </div>
  );
};
