import React, { useMemo, useState } from 'react';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
} from 'lucide-react';
import { buildDecember2026Calendar } from '../data/bunrifitData';
import { UserProfile, WasteType } from '../types/bunrifit';

interface CalendarScreenProps {
  profile: UserProfile;
  onOpenCollectionMap: () => void;
}

const WASTE_META: Record<WasteType, { label: string; dotClass: string; badgeClass: string }> = {
  recycle: {
    label: '재활용·투명페트',
    dotClass: 'bg-[#0B6E4F]',
    badgeClass: 'bg-[#E6F4EA] text-[#0B6E4F]',
  },
  food: {
    label: '음식물',
    dotClass: 'bg-amber-500',
    badgeClass: 'bg-amber-50 text-amber-800',
  },
  general: {
    label: '일반 종량제',
    dotClass: 'bg-slate-500',
    badgeClass: 'bg-slate-100 text-slate-700',
  },
  bulky: {
    label: '대형 폐기물',
    dotClass: 'bg-rose-500',
    badgeClass: 'bg-rose-50 text-rose-700',
  },
};

export const CalendarScreen: React.FC<CalendarScreenProps> = ({
  profile,
  onOpenCollectionMap,
}) => {
  const days = useMemo(
    () => buildDecember2026Calendar(profile.housingType),
    [profile.housingType]
  );

  // Default to Dec 1, 2026 (matches current date metadata 2026-12-01)
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [filterType, setFilterType] = useState<WasteType | 'all'>('all');

  const selectedPick = days.find((d) => d.day === selectedDay) || days[0];
  const shortArea = profile.neighborhood.split(' ').slice(-1)[0] || '용현동';

  // Dec 1, 2026 is Tuesday -> 2 blank cells (Sun, Mon)
  const leadingEmptyDays = [0, 1];

  return (
    <div className="flex-1 bg-[#F8FAF9] pb-24">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 pt-4 pb-3">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-[#0B6E4F]" />
            <h2 className="text-lg font-extrabold text-slate-900">2026년 12월 수거 달력</h2>
          </div>
          <button
            type="button"
            onClick={onOpenCollectionMap}
            className="px-2.5 py-1.5 rounded-xl bg-[#E6F4EA] text-[#0B6E4F] text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5" />
            특수수거함
          </button>
        </div>
        <p className="text-xs text-slate-500">
          {shortArea} · {profile.housingType} 배출 일정 기준
        </p>

        {/* Legend / Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar mt-3">
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
              filterType === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            전체 품목
          </button>
          {(Object.keys(WASTE_META) as WasteType[]).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                filterType === type
                  ? 'bg-[#E6F4EA] text-[#0B6E4F] ring-1 ring-[#0B6E4F]'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${WASTE_META[type].dotClass}`} />
              {WASTE_META[type].label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Calendar Grid */}
        <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm">
          <div className="grid grid-cols-7 text-center text-xs font-bold text-slate-400 pb-2.5">
            <span className="text-rose-500">일</span>
            <span>월</span>
            <span>화</span>
            <span>수</span>
            <span>목</span>
            <span>금</span>
            <span className="text-sky-600">토</span>
          </div>

          <div className="grid grid-cols-7 gap-y-1.5 text-center">
            {leadingEmptyDays.map((blank) => (
              <div key={`blank-${blank}`} className="h-12" />
            ))}

            {days.map((item) => {
              const isSelected = item.day === selectedDay;
              const isToday = item.day === 1;
              const visibleTypes =
                filterType === 'all'
                  ? item.types
                  : item.types.filter((t) => t === filterType);

              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => setSelectedDay(item.day)}
                  className={`h-12 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B6E4F] text-white shadow-sm'
                      : isToday
                        ? 'bg-[#E6F4EA] text-[#0B6E4F] font-bold'
                        : 'hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <span className="text-xs font-bold tabular-nums leading-none">{item.day}</span>
                  <div className="flex items-center gap-1 h-2">
                    {visibleTypes.map((type) => (
                      <span
                        key={type}
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected ? 'bg-white/90' : WASTE_META[type].dotClass
                        }`}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic TODAY PICK 배출 품목 Card */}
        <section className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-extrabold text-[#0B6E4F] tabular-nums">
                TODAY PICK · 12월 {selectedPick.day}일 ({selectedPick.weekday}) 배출 품목
              </div>
              <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                {selectedPick.todayPickTitle}
              </h3>
            </div>
          </div>

          {/* Type Badges */}
          <div className="flex flex-wrap gap-1.5">
            {selectedPick.types.map((type) => (
              <span
                key={type}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold ${WASTE_META[type].badgeClass}`}
              >
                {WASTE_META[type].label}
              </span>
            ))}
          </div>

          <div className="bg-slate-50 rounded-2xl p-3.5 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Clock className="w-3.5 h-3.5 text-[#0B6E4F]" />
              배출 가능 시간: <span className="tabular-nums">{selectedPick.disposalWindow}</span>
            </div>

            <div className="space-y-1.5 pt-1">
              {selectedPick.todayPickItems.map((itemText) => (
                <div
                  key={itemText}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0B6E4F] shrink-0" />
                  <span>{itemText}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#E6F4EA]/70 rounded-2xl p-3 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#0B6E4F] shrink-0 mt-0.5" />
            <p className="text-xs text-slate-700 leading-relaxed">{selectedPick.tip}</p>
          </div>
        </section>
      </div>
    </div>
  );
};
