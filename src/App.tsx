import React, { useCallback, useEffect, useState } from 'react';
import {
  CalendarDays,
  Camera,
  CheckCircle2,
  Home,
  ShoppingBag,
  User,
} from 'lucide-react';
import { CalendarScreen } from './components/CalendarScreen';
import { ChatRoomScreen } from './components/ChatRoomScreen';
import { CollectionMapScreen } from './components/CollectionMapScreen';
import { HomeScreen } from './components/HomeScreen';
import { MarketScreen } from './components/MarketScreen';
import { MyPageScreen } from './components/MyPageScreen';
import { OnboardingFlow } from './components/OnboardingFlow';
import { ScanView } from './components/ScanView';
import { inferScanFromFilename } from './data/bunrifitData';
import {
  compressImageFileToDataUrl,
  fetchListings,
  insertListing,
} from './lib/supabase';
import {
  AuthStage,
  HousingType,
  Listing,
  NewListingInput,
  ScanAnalysis,
  TabId,
  UserProfile,
} from './types/bunrifit';

export default function App() {
  const [authStage, setAuthStage] = useState<AuthStage>('login');
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [showMapOverlay, setShowMapOverlay] = useState(false);

  const [profile, setProfile] = useState<UserProfile>({
    nickname: '용현그린러',
    neighborhood: '인천광역시 미추홀구 용현동',
    housingType: '아파트·오피스텔',
    mannerTemp: 37.8,
    ecoPoints: 1240,
    savedKg: 14.2,
    treesPlanted: 2.4,
    isGuest: true,
  });

  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoadingListings, setIsLoadingListings] = useState(true);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [chatListing, setChatListing] = useState<Listing | null>(null);

  // Scan handoff states
  const [scanInitialImage, setScanInitialImage] = useState<string | null>(null);
  const [scanInitialAnalysis, setScanInitialAnalysis] = useState<ScanAnalysis | null>(null);
  const [prefilledMarketCreate, setPrefilledMarketCreate] = useState<{
    imageUrl: string;
    analysis: ScanAnalysis;
  } | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setIsLoadingListings(true);
      const { listings: loaded } = await fetchListings();
      if (mounted) {
        setListings(loaded);
        setIsLoadingListings(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const handleCompleteOnboarding = (isGuest: boolean) => {
    setProfile((prev) => ({
      ...prev,
      isGuest,
      nickname: isGuest ? '용현동 이웃' : '분리핏멤버',
    }));
    setAuthStage('app');
    setActiveTab('home');
  };

  const handleUploadPhotoFromHome = async (file: File) => {
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      const detected = inferScanFromFilename(file.name);
      setScanInitialImage(dataUrl);
      setScanInitialAnalysis(detected);
      setActiveTab('scan');
    } catch {
      showToast('사진을 불러오지 못했습니다. 다시 시도해 주세요.');
    }
  };

  const handleRegisterFromScan = (imageUrl: string, analysis: ScanAnalysis) => {
    setPrefilledMarketCreate({ imageUrl, analysis });
    setSelectedListing(null);
    setActiveTab('market');
  };

  const handleCreateListing = async (input: NewListingInput) => {
    const { listing } = await insertListing(input);
    setListings((prev) => [listing, ...prev]);
    setProfile((prev) => ({
      ...prev,
      ecoPoints: prev.ecoPoints + 50,
      savedKg: Number((prev.savedKg + 0.8).toFixed(1)),
      treesPlanted: Number((prev.treesPlanted + 0.1).toFixed(1)),
    }));
    showToast('동네 마켓에 등록되었어요! (+50P 에코포인트)');
  };

  const handleCompleteDisposalGuide = (points: number, savedKg: number) => {
    setProfile((prev) => ({
      ...prev,
      ecoPoints: prev.ecoPoints + points,
      savedKg: Number((prev.savedKg + savedKg).toFixed(1)),
      treesPlanted: Number((prev.treesPlanted + 0.1).toFixed(1)),
    }));
    showToast(`올바른 분리배출 완료! +${points}P 적립되었어요.`);
  };

  const handleEarnQuizPoints = (points: number) => {
    setProfile((prev) => ({
      ...prev,
      ecoPoints: prev.ecoPoints + points,
    }));
    showToast(`퀴즈 정답! +${points}P가 적립되었어요.`);
  };

  const switchTab = (tab: TabId) => {
    setShowMapOverlay(false);
    setChatListing(null);
    if (tab !== 'market') {
      setSelectedListing(null);
    }
    if (tab === 'scan') {
      setScanInitialImage(null);
      setScanInitialAnalysis(null);
    }
    setActiveTab(tab);
  };

  const showBottomNav = authStage === 'app' && !chatListing && !showMapOverlay;

  return (
    <div className="min-h-dvh w-full bg-[#EDF2EF] flex justify-center">
      <div className="w-full max-w-[430px] min-h-dvh bg-[#F8FAF9] shadow-2xl shadow-emerald-950/15 relative flex flex-col overflow-x-hidden">
        {/* Global Toast */}
        {toastMessage && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[60] max-w-[390px] w-[calc(100%-32px)] pointer-events-none">
            <div className="bg-slate-900/95 text-white px-4 py-3 rounded-2xl shadow-lg text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" />
              <span>{toastMessage}</span>
            </div>
          </div>
        )}

        {/* Auth / Onboarding Screens (1.login.png, 2.onboarding.png) */}
        {authStage !== 'app' ? (
          <OnboardingFlow
            stage={authStage}
            selectedNeighborhood={profile.neighborhood}
            selectedHousing={profile.housingType}
            onChangeStage={setAuthStage}
            onSelectNeighborhood={(neighborhood) =>
              setProfile((prev) => ({ ...prev, neighborhood }))
            }
            onSelectHousing={(housingType: HousingType) =>
              setProfile((prev) => ({ ...prev, housingType }))
            }
            onCompleteOnboarding={handleCompleteOnboarding}
          />
        ) : chatListing ? (
          /* Screen 7: Chat Room */
          <ChatRoomScreen
            listing={chatListing}
            onBack={() => setChatListing(null)}
          />
        ) : showMapOverlay ? (
          /* Screen 10: Special Collection Bins Map */
          <CollectionMapScreen
            profile={profile}
            onBack={() => setShowMapOverlay(false)}
          />
        ) : (
          /* Main 5-Tab Views */
          <main className="flex-1 flex flex-col">
            {activeTab === 'home' && (
              <HomeScreen
                profile={profile}
                listings={listings}
                onStartCameraScan={() => switchTab('scan')}
                onUploadPhotoForScan={handleUploadPhotoFromHome}
                onOpenMarket={() => switchTab('market')}
                onSelectListing={(listing) => {
                  setSelectedListing(listing);
                  setActiveTab('market');
                }}
                onOpenCollectionMap={() => setShowMapOverlay(true)}
                onOpenCalendar={() => switchTab('calendar')}
                onChangeNeighborhood={() => setAuthStage('onboarding')}
                onEarnQuizPoints={handleEarnQuizPoints}
              />
            )}

            {activeTab === 'market' && (
              <MarketScreen
                profile={profile}
                listings={listings}
                isLoading={isLoadingListings}
                selectedListing={selectedListing}
                prefilledCreateData={prefilledMarketCreate}
                onSelectListing={setSelectedListing}
                onCreateListing={handleCreateListing}
                onStartChat={(listing) => setChatListing(listing)}
                onClearPrefill={() => setPrefilledMarketCreate(null)}
              />
            )}

            {activeTab === 'scan' && (
              <ScanView
                initialImageUrl={scanInitialImage}
                initialAnalysis={scanInitialAnalysis}
                onClose={() => switchTab('home')}
                onRegisterToMarket={handleRegisterFromScan}
                onCompleteDisposalGuide={handleCompleteDisposalGuide}
              />
            )}

            {activeTab === 'calendar' && (
              <CalendarScreen
                profile={profile}
                onOpenCollectionMap={() => setShowMapOverlay(true)}
              />
            )}

            {activeTab === 'mypage' && (
              <MyPageScreen
                profile={profile}
                listings={listings}
                onSelectListing={(listing) => {
                  setSelectedListing(listing);
                  setActiveTab('market');
                }}
                onManageNeighborhood={() => setAuthStage('onboarding')}
                onOpenCollectionMap={() => setShowMapOverlay(true)}
                onOpenMarket={() => switchTab('market')}
              />
            )}
          </main>
        )}

        {/* Fixed 5-Tab Bottom Navigation */}
        {showBottomNav && (
          <nav
            aria-label="주요 메뉴"
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-2 h-16 grid grid-cols-5 items-center"
          >
            <button
              type="button"
              onClick={() => switchTab('home')}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                activeTab === 'home' ? 'text-[#0B6E4F]' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Home className="w-5 h-5" strokeWidth={activeTab === 'home' ? 2.4 : 1.9} />
              <span className="text-[10px] font-bold tracking-tight">홈</span>
            </button>

            <button
              type="button"
              onClick={() => switchTab('market')}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                activeTab === 'market' ? 'text-[#0B6E4F]' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <ShoppingBag
                className="w-5 h-5"
                strokeWidth={activeTab === 'market' ? 2.4 : 1.9}
              />
              <span className="text-[10px] font-bold tracking-tight">동네나눔</span>
            </button>

            <button
              type="button"
              onClick={() => switchTab('scan')}
              className="flex flex-col items-center justify-center -mt-3 cursor-pointer"
              aria-label="AI 스캔"
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md transition-transform active:scale-95 ${
                  activeTab === 'scan'
                    ? 'bg-slate-900 text-[#34D399]'
                    : 'bg-[#0B6E4F] text-white'
                }`}
              >
                <Camera className="w-5 h-5" />
              </div>
              <span
                className={`text-[10px] font-extrabold mt-0.5 tracking-tight ${
                  activeTab === 'scan' ? 'text-[#0B6E4F]' : 'text-slate-600'
                }`}
              >
                AI 스캔
              </span>
            </button>

            <button
              type="button"
              onClick={() => switchTab('calendar')}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                activeTab === 'calendar'
                  ? 'text-[#0B6E4F]'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <CalendarDays
                className="w-5 h-5"
                strokeWidth={activeTab === 'calendar' ? 2.4 : 1.9}
              />
              <span className="text-[10px] font-bold tracking-tight">수거달력</span>
            </button>

            <button
              type="button"
              onClick={() => switchTab('mypage')}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                activeTab === 'mypage' ? 'text-[#0B6E4F]' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <User className="w-5 h-5" strokeWidth={activeTab === 'mypage' ? 2.4 : 1.9} />
              <span className="text-[10px] font-bold tracking-tight">마이</span>
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
