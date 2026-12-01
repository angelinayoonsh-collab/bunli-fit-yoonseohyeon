import React, { useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  Clock,
  Cpu,
  MapPin,
  Navigation,
  Shirt,
} from 'lucide-react';
import { COLLECTION_BINS } from '../data/bunrifitData';
import { BinCategory, CollectionBin, UserProfile } from '../types/bunrifit';

interface CollectionMapScreenProps {
  profile: UserProfile;
  onBack: () => void;
}

const BIN_FILTERS: BinCategory[] = ['전체', '폐건전지·형광등', '소형가전', '의류수거함'];

export const CollectionMapScreen: React.FC<CollectionMapScreenProps> = ({
  profile,
  onBack,
}) => {
  const [filter, setFilter] = useState<BinCategory>('전체');
  const [selectedBin, setSelectedBin] = useState<CollectionBin>(COLLECTION_BINS[1]);
  const [showRoute, setShowRoute] = useState(false);

  const visibleBins = COLLECTION_BINS.filter(
    (b) => filter === '전체' || b.category === filter
  );

  const getBinIcon = (category: CollectionBin['category']) => {
    if (category === '폐건전지·형광등') return <BatteryCharging className="w-4 h-4" />;
    if (category === '소형가전') return <Cpu className="w-4 h-4" />;
    return <Shirt className="w-4 h-4" />;
  };

  const getBinColor = (category: CollectionBin['category']) => {
    if (category === '폐건전지·형광등') return 'bg-amber-500 text-white';
    if (category === '소형가전') return 'bg-[#0B6E4F] text-white';
    return 'bg-sky-600 text-white';
  };

  const shortArea = profile.neighborhood.split(' ').slice(-1)[0] || '용현동';

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAF9] min-h-dvh pb-20">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 pt-3 pb-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center text-slate-800 cursor-pointer"
            aria-label="뒤로가기"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-center">
            <h2 className="text-sm font-extrabold text-slate-900">
              {shortArea} 반경 500m 특수 수거함
            </h2>
            <p className="text-[11px] text-slate-500">
              폐건전지·형광등 · 소형가전 · 의류수거함 위치
            </p>
          </div>
          <div className="w-10" />
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {BIN_FILTERS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setFilter(tab);
                setShowRoute(false);
                const first = COLLECTION_BINS.find(
                  (b) => tab === '전체' || b.category === tab
                );
                if (first) setSelectedBin(first);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab
                  ? 'bg-[#0B6E4F] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Neighborhood Vector Map */}
      <div className="relative mx-4 mt-3 h-[280px] rounded-3xl overflow-hidden border border-slate-200 bg-[#EBF3EE] shadow-inner">
        {/* Stylized Map Grid & Roads */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 400 280"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Blocks */}
          <rect x="20" y="20" width="95" height="70" rx="10" fill="#DDEBE3" />
          <rect x="140" y="20" width="110" height="75" rx="10" fill="#DDEBE3" />
          <rect x="275" y="25" width="105" height="70" rx="10" fill="#DDEBE3" />
          <rect x="25" y="120" width="105" height="90" rx="10" fill="#DDEBE3" />
          <rect x="155" y="125" width="100" height="80" rx="10" fill="#D5E8DC" />
          <rect x="280" y="125" width="95" height="95" rx="10" fill="#DDEBE3" />

          {/* Roads */}
          <line x1="0" y1="108" x2="400" y2="108" stroke="#FFFFFF" strokeWidth="10" />
          <line x1="130" y1="0" x2="130" y2="280" stroke="#FFFFFF" strokeWidth="9" />
          <line x1="265" y1="0" x2="265" y2="280" stroke="#FFFFFF" strokeWidth="8" />
          <line x1="0" y1="225" x2="400" y2="225" stroke="#FFFFFF" strokeWidth="8" />

          {/* 500m Radius Circle */}
          <circle
            cx="200"
            cy="140"
            r="118"
            fill="rgba(11, 110, 79, 0.05)"
            stroke="#0B6E4F"
            strokeOpacity="0.28"
            strokeDasharray="5 5"
          />

          {/* Walking route line when active */}
          {showRoute && (
            <line
              x1="200"
              y1="140"
              x2={(selectedBin.xPercent / 100) * 400}
              y2={(selectedBin.yPercent / 100) * 280}
              stroke="#0B6E4F"
              strokeWidth="4"
              strokeDasharray="6 4"
            />
          )}
        </svg>

        {/* User Current Position */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none"
          style={{ left: '50%', top: '50%' }}
        >
          <div className="w-5 h-5 rounded-full bg-slate-900 border-2 border-white shadow-md flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-[#34D399]" />
          </div>
          <span className="mt-1 px-2 py-0.5 rounded-md bg-slate-900/85 text-white text-[10px] font-bold whitespace-nowrap">
            내 위치
          </span>
        </div>

        {/* Pins */}
        {visibleBins.map((bin) => {
          const isSelected = selectedBin.id === bin.id;
          return (
            <button
              key={bin.id}
              type="button"
              onClick={() => {
                setSelectedBin(bin);
                setShowRoute(false);
              }}
              style={{ left: `${bin.xPercent}%`, top: `${bin.yPercent}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-transform cursor-pointer ${
                isSelected ? 'scale-115 z-10' : 'hover:scale-105'
              }`}
              aria-label={bin.name}
            >
              <div
                className={`w-9 h-9 rounded-full border-2 border-white shadow-md flex items-center justify-center ${getBinColor(
                  bin.category
                )} ${isSelected ? 'ring-3 ring-[#0B6E4F]/30' : ''}`}
              >
                {getBinIcon(bin.category)}
              </div>
              <span className="mt-0.5 px-1.5 py-0.5 rounded bg-white/95 text-slate-800 text-[10px] font-bold shadow-xs whitespace-nowrap max-w-[96px] truncate">
                {bin.distanceMeters}m
              </span>
            </button>
          );
        })}

        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[11px] font-bold text-[#0B6E4F]">
          반경 500m · {visibleBins.length}개 수거함
        </div>
      </div>

      {/* Selected Bin Detail Card */}
      <div className="p-4 flex-1">
        <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-[#0B6E4F]">
                {selectedBin.category} · 도보 {selectedBin.walkMinutes}분 ({selectedBin.distanceMeters}m)
              </span>
              <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                {selectedBin.name}
              </h3>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {selectedBin.address}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Clock className="w-3.5 h-3.5 text-[#0B6E4F]" />
            운영 시간: {selectedBin.hours}
          </div>

          <div className="bg-slate-50 rounded-2xl p-3">
            <div className="text-[11px] font-bold text-slate-500 mb-1.5">배출 가능 품목</div>
            <div className="flex flex-wrap gap-1.5">
              {selectedBin.acceptedItems.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {showRoute && (
            <div className="bg-[#E6F4EA] rounded-2xl p-3.5 space-y-1.5">
              <div className="text-xs font-extrabold text-[#0B6E4F]">
                도보 길찾기 안내 (약 {selectedBin.walkMinutes}분 소요)
              </div>
              {selectedBin.directions.map((step, i) => (
                <div key={step} className="text-xs text-slate-800 flex items-start gap-2">
                  <span className="font-extrabold text-[#0B6E4F] tabular-nums">{i + 1}.</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowRoute((prev) => !prev)}
            className="w-full min-h-[48px] rounded-2xl bg-[#0B6E4F] hover:bg-[#095940] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Navigation className="w-4 h-4" />
            {showRoute ? '길찾기 안내 닫기' : '도보 길찾기 안내 시작'}
          </button>
        </div>
      </div>
    </div>
  );
};
