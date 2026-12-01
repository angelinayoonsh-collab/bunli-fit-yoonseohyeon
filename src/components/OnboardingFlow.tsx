import React, { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Camera,
  Check,
  ChevronRight,
  Home,
  Leaf,
  MapPin,
  Navigation,
  Recycle,
  Search,
} from 'lucide-react';
import { NEIGHBORHOOD_OPTIONS } from '../data/bunrifitData';
import { AuthStage, HousingType } from '../types/bunrifit';
import { BunriFitLogo } from './SafeImage';

interface OnboardingFlowProps {
  stage: Exclude<AuthStage, 'app'>;
  selectedNeighborhood: string;
  selectedHousing: HousingType;
  onChangeStage: (stage: AuthStage) => void;
  onSelectNeighborhood: (neighborhood: string) => void;
  onSelectHousing: (housing: HousingType) => void;
  onCompleteOnboarding: (isGuest: boolean) => void;
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  stage,
  selectedNeighborhood,
  selectedHousing,
  onChangeStage,
  onSelectNeighborhood,
  onSelectHousing,
  onCompleteOnboarding,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);
  const [isGuestFlow, setIsGuestFlow] = useState(true);

  const filteredNeighborhoods = NEIGHBORHOOD_OPTIONS.filter((item) =>
    item.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const handleDetectLocation = () => {
    setGpsStatus('현재 위치 확인 완료 · 인천광역시 미추홀구 용현동');
    onSelectNeighborhood('인천광역시 미추홀구 용현동');
  };

  if (stage === 'login') {
    return (
      <div className="flex-1 flex flex-col justify-between bg-[#F8FAF9] px-6 pt-12 pb-8 min-h-dvh">
        {/* Top Hero */}
        <div>
          <div className="flex items-center gap-3 mb-7">
            <BunriFitLogo size={44} />
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-[#0B6E4F]">분리핏</h1>
              <p className="text-xs font-medium text-slate-500">우리 동네 AI 분리배출 &amp; 순환 마켓</p>
            </div>
          </div>

          <div className="bg-[#E6F4EA] rounded-3xl p-6 mb-6 relative overflow-hidden">
            <p className="text-xs font-semibold text-[#0B6E4F] mb-2">
              버리기 전 3초 스캔 · 동네 이웃과 바로 나눔
            </p>
            <h2 className="text-[24px] font-extrabold leading-snug text-slate-900 mb-3 text-balance">
              헷갈리는 분리배출은 찍고,
              <br />
              멀쩡한 물건은 이웃에게.
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              거주 동네와 주거 형태에 맞춘 정확한 수거 요일과 AI 분리배출 가이드를 한 번에 확인하세요.
            </p>

            <div className="grid grid-cols-3 gap-2.5 mt-5">
              <div className="bg-white/90 rounded-2xl p-3">
                <Camera className="w-5 h-5 text-[#0B6E4F] mb-1.5" />
                <div className="text-xs font-bold text-slate-900">AI 3초 판독</div>
                <div className="text-[11px] text-slate-500 mt-0.5">세척·배출법</div>
              </div>
              <div className="bg-white/90 rounded-2xl p-3">
                <Recycle className="w-5 h-5 text-[#0B6E4F] mb-1.5" />
                <div className="text-xs font-bold text-slate-900">동네나눔</div>
                <div className="text-[11px] text-slate-500 mt-0.5">문고리 10초</div>
              </div>
              <div className="bg-white/90 rounded-2xl p-3">
                <Leaf className="w-5 h-5 text-[#0B6E4F] mb-1.5" />
                <div className="text-xs font-bold text-slate-900">수거 캘린더</div>
                <div className="text-[11px] text-slate-500 mt-0.5">배출일 알림</div>
              </div>
            </div>
          </div>
        </div>

        {/* Auth Actions */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              setIsGuestFlow(false);
              onChangeStage('onboarding');
            }}
            className="w-full min-h-[48px] rounded-2xl bg-[#FEE500] hover:bg-[#F5DC00] text-[#191919] font-bold text-sm flex items-center justify-center gap-2 transition-colors active:scale-[0.99] cursor-pointer"
          >
            <span className="w-5 h-5 rounded-full bg-[#191919] text-[#FEE500] text-[11px] font-extrabold flex items-center justify-center">
              K
            </span>
            카카오로 3초 만에 시작하기
          </button>

          <button
            type="button"
            onClick={() => {
              setIsGuestFlow(false);
              onChangeStage('onboarding');
            }}
            className="w-full min-h-[48px] rounded-2xl bg-[#03C75A] hover:bg-[#02B350] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors active:scale-[0.99] cursor-pointer"
          >
            <span className="font-extrabold text-sm">N</span>
            네이버로 시작하기
          </button>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => {
                setIsGuestFlow(true);
                onChangeStage('onboarding');
              }}
              className="w-full min-h-[48px] rounded-2xl bg-[#0B6E4F] hover:bg-[#095940] text-white font-semibold text-sm flex items-center justify-center gap-1.5 shadow-sm transition-colors active:scale-[0.99] cursor-pointer"
            >
              로그인 없이 내 동네 기준 먼저 둘러보기
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-center text-[11px] text-slate-400 pt-1">
            인천 미추홀구 용현동 포함 전국 시범 지역 지원 중
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col justify-between bg-[#F8FAF9] px-5 pt-6 pb-7 min-h-dvh">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={() => onChangeStage('login')}
            className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="이전으로"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="text-xs font-semibold text-[#0B6E4F] tabular-nums">
            동네 맞춤 설정 1 / 1
          </span>
        </div>

        <h2 className="text-2xl font-extrabold text-slate-900 leading-snug mb-1.5">
          우리 동네와 주거 형태를
          <br />
          선택해 주세요
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          동네별로 다른 재활용 배출 요일과 500m 내 나눔 피드를 정확히 맞춰드려요.
        </p>

        {/* Step 1: Neighborhood */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2.5">
            <label className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#0B6E4F]" />
              거주 지역 선택
            </label>
            <button
              type="button"
              onClick={handleDetectLocation}
              className="text-xs font-semibold text-[#0B6E4F] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5" />
              현위치 자동 찾기
            </button>
          </div>

          <div className="relative mb-3">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="동 이름으로 검색 (예: 용현동, 송도1동)"
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B6E4F]"
            />
          </div>

          {gpsStatus && (
            <p className="text-xs font-medium text-[#0B6E4F] bg-[#E6F4EA] rounded-xl px-3 py-2 mb-2.5">
              {gpsStatus}
            </p>
          )}

          <div className="space-y-2 max-h-[196px] overflow-y-auto pr-0.5">
            {filteredNeighborhoods.map((area) => {
              const active = selectedNeighborhood === area;
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => onSelectNeighborhood(area)}
                  className={`w-full min-h-[46px] px-4 py-2.5 rounded-2xl border text-left text-sm font-medium flex items-center justify-between transition-all cursor-pointer ${
                    active
                      ? 'bg-[#E6F4EA] border-[#0B6E4F] text-[#0B6E4F] font-bold'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span>{area}</span>
                  {active && <Check className="w-4 h-4 text-[#0B6E4F] shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Housing Type */}
        <div>
          <label className="text-sm font-bold text-slate-900 block mb-2.5">
            주거 형태 선택 (배출 요일 기준)
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onSelectHousing('아파트·오피스텔')}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                selectedHousing === '아파트·오피스텔'
                  ? 'bg-[#E6F4EA] border-[#0B6E4F] text-[#0B6E4F]'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              <Building2 className="w-6 h-6 mb-2" />
              <div className="text-sm font-bold">아파트·오피스텔</div>
              <div className="text-[11px] opacity-80 mt-0.5">단지 내 분리수거장</div>
            </button>

            <button
              type="button"
              onClick={() => onSelectHousing('빌라·단독·원룸')}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                selectedHousing === '빌라·단독·원룸'
                  ? 'bg-[#E6F4EA] border-[#0B6E4F] text-[#0B6E4F]'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              <Home className="w-6 h-6 mb-2" />
              <div className="text-sm font-bold">빌라·단독·원룸</div>
              <div className="text-[11px] opacity-80 mt-0.5">문 앞 요일별 배출</div>
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onCompleteOnboarding(isGuestFlow)}
        className="w-full min-h-[52px] mt-6 rounded-2xl bg-[#0B6E4F] hover:bg-[#095940] text-white font-bold text-base shadow-md shadow-[#0B6E4F]/20 transition-all active:scale-[0.99] cursor-pointer"
      >
        {selectedNeighborhood.split(' ').slice(-1)[0]} 기준으로 분리핏 시작하기
      </button>
    </div>
  );
};
