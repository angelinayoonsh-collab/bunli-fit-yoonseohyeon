import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Camera,
  Check,
  CheckCircle2,
  Image as ImageIcon,
  RefreshCw,
  RotateCcw,
  Share2,
  Sparkles,
} from 'lucide-react';
import { inferScanFromFilename, SCAN_PRESETS } from '../data/bunrifitData';
import { compressImageFileToDataUrl } from '../lib/supabase';
import { ScanAnalysis } from '../types/bunrifit';
import { SafeImage } from './SafeImage';

interface ScanViewProps {
  initialImageUrl?: string | null;
  initialAnalysis?: ScanAnalysis | null;
  onClose: () => void;
  onRegisterToMarket: (imageUrl: string, analysis: ScanAnalysis) => void;
  onCompleteDisposalGuide: (points: number, savedKg: number) => void;
}

type ScanPhase = 'viewfinder' | 'scanning' | 'result';

export const ScanView: React.FC<ScanViewProps> = ({
  initialImageUrl = null,
  initialAnalysis = null,
  onClose,
  onRegisterToMarket,
  onCompleteDisposalGuide,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [phase, setPhase] = useState<ScanPhase>(initialImageUrl ? 'scanning' : 'viewfinder');
  const [capturedImage, setCapturedImage] = useState<string>(initialImageUrl || '');
  const [analysis, setAnalysis] = useState<ScanAnalysis>(
    initialAnalysis || SCAN_PRESETS.pet
  );
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const [guideSaved, setGuideSaved] = useState(false);

  useEffect(() => {
    if (initialImageUrl) {
      setCapturedImage(initialImageUrl);
      if (initialAnalysis) setAnalysis(initialAnalysis);
      setPhase('scanning');
    }
  }, [initialImageUrl, initialAnalysis]);

  useEffect(() => {
    if (phase !== 'scanning') return;
    const timer = window.setTimeout(() => {
      setPhase('result');
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'viewfinder') {
      stopCamera();
      return;
    }

    let cancelled = false;
    async function startCamera() {
      setCameraError(null);
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError('이 브라우저에서는 카메라 직접 호출이 제한되어 앨범/샘플 스캔을 사용합니다.');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setCameraReady(true);
        }
      } catch {
        if (!cancelled) {
          setCameraError('카메라 권한이 꺼져 있거나 장치에 연결된 카메라가 없습니다. 아래 앨범 불러오기 또는 샘플 촬영을 이용해 주세요.');
        }
      }
    }

    startCamera();
    return () => {
      cancelled = true;
      stopCamera();
    };
  }, [phase]);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
  };

  const handleCaptureFromVideo = () => {
    if (videoRef.current && cameraReady && videoRef.current.videoWidth > 0) {
      const video = videoRef.current;
      const maxWidth = 720;
      const scale = video.videoWidth > maxWidth ? maxWidth / video.videoWidth : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(video.videoWidth * scale);
      canvas.height = Math.round(video.videoHeight * scale);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        setCapturedImage(dataUrl);
        setAnalysis(SCAN_PRESETS.plastic);
        setCheckedSteps([]);
        setGuideSaved(false);
        setPhase('scanning');
        return;
      }
    }

    // Fallback capture with generated PET bottle asset if camera isn't active
    handleRunSampleScan('/src/assets/images/scan_pet_bottle_1796129692391.jpg', SCAN_PRESETS.pet);
  };

  const handleRunSampleScan = (imgUrl: string, preset: ScanAnalysis) => {
    setCapturedImage(imgUrl);
    setAnalysis(preset);
    setCheckedSteps([]);
    setGuideSaved(false);
    setPhase('scanning');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      const detected = inferScanFromFilename(file.name);
      setCapturedImage(dataUrl);
      setAnalysis(detected);
      setCheckedSteps([]);
      setGuideSaved(false);
      setPhase('scanning');
    } catch {
      // Ignore invalid image
    }
    e.target.value = '';
  };

  const toggleStep = (stepNum: number) => {
    setCheckedSteps((prev) =>
      prev.includes(stepNum) ? prev.filter((s) => s !== stepNum) : [...prev, stepNum]
    );
  };

  const handleConfirmDisposal = () => {
    if (guideSaved) return;
    setGuideSaved(true);
    onCompleteDisposalGuide(20, analysis.carbonSavedKg);
  };

  if (phase === 'viewfinder') {
    return (
      <div className="flex-1 flex flex-col bg-slate-950 text-white min-h-dvh pb-20">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 h-14 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-xl text-white hover:bg-white/10 cursor-pointer"
            aria-label="뒤로가기"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="text-sm font-bold">AI 분리배출 · 나눔 스캐너</span>
          <span className="text-xs text-emerald-300 font-semibold">자동 판독</span>
        </div>

        {/* Camera Viewport */}
        <div className="relative flex-1 mx-4 rounded-3xl overflow-hidden bg-slate-900 border border-white/10 flex flex-col items-center justify-center">
          <video
            ref={videoRef}
            playsInline
            muted
            className={`w-full h-full object-cover ${cameraReady ? 'block' : 'hidden'}`}
          />

          {!cameraReady && (
            <div className="p-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#0B6E4F]/30 border border-emerald-400/30 flex items-center justify-center mx-auto">
                <Camera className="w-8 h-8 text-emerald-300" />
              </div>
              <div>
                <p className="text-sm font-bold text-white mb-1">
                  사물을 네모 프레임 안에 맞춰주세요
                </p>
                <p className="text-xs text-slate-400 leading-relaxed max-w-[260px] mx-auto">
                  {cameraError || '카메라를 연결하는 중입니다...'}
                </p>
              </div>

              {/* Quick sample buttons for instant testing */}
              <div className="pt-2">
                <p className="text-[11px] text-slate-400 mb-2">샘플 사물로 바로 테스트하기</p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleRunSampleScan(
                        '/src/assets/images/scan_pet_bottle_1796129692391.jpg',
                        SCAN_PRESETS.pet
                      )
                    }
                    className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-emerald-200 cursor-pointer"
                  >
                    투명 페트병 스캔
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleRunSampleScan(
                        '/src/assets/images/market_desk_lamp_1796129692370.jpg',
                        SCAN_PRESETS.appliance
                      )
                    }
                    className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-emerald-200 cursor-pointer"
                  >
                    LED 스탠드 스캔
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Viewfinder Reticle Overlay */}
          <div className="pointer-events-none absolute inset-8 border-2 border-dashed border-emerald-300/60 rounded-2xl">
            <div className="absolute -top-0.5 -left-0.5 w-6 h-6 border-t-4 border-l-4 border-[#34D399] rounded-tl-xl" />
            <div className="absolute -top-0.5 -right-0.5 w-6 h-6 border-t-4 border-r-4 border-[#34D399] rounded-tr-xl" />
            <div className="absolute -bottom-0.5 -left-0.5 w-6 h-6 border-b-4 border-l-4 border-[#34D399] rounded-bl-xl" />
            <div className="absolute -bottom-0.5 -right-0.5 w-6 h-6 border-b-4 border-r-4 border-[#34D399] rounded-br-xl" />
          </div>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/65 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-[11px] font-medium text-emerald-100 whitespace-nowrap">
            배출 전 세척·라벨 상태와 재사용 가능 여부를 분석해요
          </div>
        </div>

        {/* Camera Controls */}
        <div className="px-6 py-5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-w-[68px] min-h-[48px] flex flex-col items-center justify-center gap-1 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
          >
            <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center">
              <ImageIcon className="w-5 h-5" />
            </div>
            <span>앨범 선택</span>
          </button>

          <button
            type="button"
            onClick={handleCaptureFromVideo}
            className="w-[72px] h-[72px] rounded-full bg-white p-1.5 shadow-lg active:scale-95 transition-transform cursor-pointer"
            aria-label="사진 촬영하기"
          >
            <div className="w-full h-full rounded-full border-4 border-[#0B6E4F] bg-[#E6F4EA] flex items-center justify-center">
              <Camera className="w-6 h-6 text-[#0B6E4F]" />
            </div>
          </button>

          <button
            type="button"
            onClick={() =>
              handleRunSampleScan(
                '/src/assets/images/market_tumbler_bottle_1796129692981.jpg',
                SCAN_PRESETS.tumbler
              )
            }
            className="min-w-[68px] min-h-[48px] flex flex-col items-center justify-center gap-1 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
          >
            <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-emerald-300" />
            </div>
            <span>예시 촬영</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </div>
    );
  }

  if (phase === 'scanning') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-slate-950 text-white px-6 min-h-dvh pb-20">
        <div className="relative w-full max-w-[300px] aspect-[4/3] rounded-3xl overflow-hidden border-2 border-[#34D399] shadow-2xl mb-6">
          <SafeImage
            src={capturedImage}
            alt="스캔 중인 이미지"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-x-0 top-0 h-1 bg-[#34D399] shadow-[0_0_16px_#34D399] animate-scan-beam" />
        </div>
        <div className="flex items-center gap-2 text-emerald-300 font-bold text-base mb-1.5">
          <RefreshCw className="w-4 h-4 animate-spin" />
          <span>AI가 재질과 상태를 분석하고 있어요</span>
        </div>
        <p className="text-xs text-slate-400 text-center">
          분리배출 기준 및 동네 나눔 가능 여부를 확인 중입니다...
        </p>
      </div>
    );
  }

  // Screen 5: AI Scan Result
  return (
    <div className="flex-1 bg-[#F8FAF9] pb-24">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-100 px-4 h-13 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setPhase('viewfinder')}
          className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center text-slate-700 cursor-pointer"
          aria-label="다시 촬영"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2 className="text-sm font-extrabold text-slate-900">AI 분리배출 판독 결과</h2>
        <button
          type="button"
          onClick={() => setPhase('viewfinder')}
          className="text-xs font-bold text-[#0B6E4F] flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> 재촬영
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Preview & Classification Card */}
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
          <div className="relative aspect-[4/3] bg-slate-100">
            <SafeImage
              src={capturedImage}
              alt={analysis.itemName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
              <div className="text-[11px] font-bold text-[#A7F3D0]">
                {analysis.categoryBadge}
              </div>
              <h3 className="text-lg font-extrabold leading-snug mt-0.5">
                {analysis.itemName}
              </h3>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div className="bg-[#E6F4EA] rounded-2xl p-3.5">
              <div className="text-xs font-bold text-[#0B6E4F] mb-1">판독 결과 안내</div>
              <p className="text-sm font-extrabold text-slate-900">{analysis.disposalMethod}</p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                예상 탄소 절감 효과 <span className="font-bold text-[#0B6E4F] tabular-nums">{analysis.carbonSavedKg}kg CO₂e</span>
              </p>
            </div>

            {/* Quick preset switch if user uploaded another item */}
            <div>
              <div className="text-[11px] font-semibold text-slate-400 mb-1.5">
                품목이 다르다면 직접 선택해 보세요
              </div>
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {Object.values(SCAN_PRESETS).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setAnalysis(preset);
                      setCheckedSteps([]);
                      setGuideSaved(false);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      analysis.id === preset.id
                        ? 'bg-[#0B6E4F] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {preset.itemName.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3-Step Checklist */}
        <section className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-extrabold text-slate-900">올바른 배출 3단계 체크리스트</h3>
            <span className="text-xs font-bold text-[#0B6E4F] tabular-nums">
              {checkedSteps.length} / 3 완료
            </span>
          </div>

          <div className="space-y-2.5">
            {analysis.steps.map((s) => {
              const checked = checkedSteps.includes(s.step);
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => toggleStep(s.step)}
                  className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                    checked
                      ? 'bg-[#E6F4EA]/70 border-[#0B6E4F]'
                      : 'bg-slate-50 border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                      checked
                        ? 'bg-[#0B6E4F] text-white'
                        : 'bg-white border border-slate-300 text-slate-500'
                    }`}
                  >
                    {checked ? <Check className="w-3.5 h-3.5" /> : s.step}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">{s.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">{s.detail}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-3 p-3 rounded-2xl bg-amber-50/80 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-900 leading-relaxed">{analysis.cautionNote}</p>
          </div>
        </section>

        {/* Actions */}
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={() => onRegisterToMarket(capturedImage, analysis)}
            className="w-full min-h-[52px] rounded-2xl bg-[#0B6E4F] hover:bg-[#095940] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-[#0B6E4F]/20 active:scale-[0.99] transition-all cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            찍은 사진 그대로 동네 마켓에 10초 등록하기
          </button>

          <button
            type="button"
            onClick={handleConfirmDisposal}
            className={`w-full min-h-[48px] rounded-2xl font-bold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              guideSaved
                ? 'bg-[#E6F4EA] text-[#0B6E4F] border border-[#0B6E4F]'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {guideSaved ? '분리배출 완료! (+20P 에코포인트 적립됨)' : '안내대로 올바르게 분리배출 완료 (+20P)'}
          </button>
        </div>
      </div>
    </div>
  );
};
