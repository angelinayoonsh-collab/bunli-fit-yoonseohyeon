import React, { useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  Check,
  DoorClosed,
  MapPin,
  Send,
  Thermometer,
} from 'lucide-react';
import { formatPriceKRW } from '../lib/supabase';
import { ChatMessage, Listing } from '../types/bunrifit';
import { SafeImage } from './SafeImage';

interface ChatRoomScreenProps {
  listing: Listing;
  onBack: () => void;
}

const QUICK_REPLIES = [
  '시간 맞춰 갈게요',
  '문고리 사진 요청',
  '수령 완료 인사',
];

export const ChatRoomScreen: React.FC<ChatRoomScreenProps> = ({ listing, onBack }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'system',
      text: `${listing.seller_name}님과의 친환경 1:1 나눔 채팅이 시작되었어요.`,
      time: '방금',
    },
    {
      id: 'm2',
      sender: 'neighbor',
      text: `안녕하세요! '${listing.title}' 관심 있으실까요? ${listing.campus_zone}에서 비대면 문고리 나눔도 가능해요.`,
      time: '오후 6:42',
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [scheduleTime, setScheduleTime] = useState('오늘 19:30');
  const [scheduleLocation, setScheduleLocation] = useState(listing.campus_zone);

  const nowTimeLabel = () => {
    const d = new Date();
    const h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, '0');
    return `${h >= 12 ? '오후' : '오전'} ${h > 12 ? h - 12 : h || 12}:${m}`;
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const msgId = `me-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: msgId, sender: 'me', text: trimmed, time: nowTimeLabel() },
    ]);
    setInputText('');

    // Simulate realistic neighbor reply
    window.setTimeout(() => {
      let reply = '네, 좋습니다! 도착하시기 5분 전에 톡 남겨주세요.';
      if (trimmed.includes('문고리 사진')) {
        reply = '네, 문고리에 걸어두고 바로 사진 찍어서 보내드릴게요!';
      } else if (trimmed.includes('수령 완료')) {
        reply = '잘 수령하셨다니 다행이에요! 오늘도 알뜰한 자원순환 함께해요 :)';
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `nb-${Date.now()}`,
          sender: 'neighbor',
          text: reply,
          time: nowTimeLabel(),
        },
      ]);
    }, 650);
  };

  const handleSendAppointmentCard = (e: React.FormEvent) => {
    e.preventDefault();
    setMessages((prev) => [
      ...prev,
      {
        id: `apt-${Date.now()}`,
        sender: 'me',
        text: '문고리 비대면 나눔 약속을 보냈어요.',
        time: nowTimeLabel(),
        appointmentCard: {
          dateLabel: '오늘',
          timeLabel: scheduleTime,
          location: scheduleLocation,
          method: '문고리 비대면 나눔',
          confirmed: true,
        },
      },
    ]);
    setShowScheduleModal(false);

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `nb-apt-${Date.now()}`,
          sender: 'neighbor',
          text: `${scheduleTime}에 맞춰 ${scheduleLocation} 쪽으로 준비해 둘게요!`,
          time: nowTimeLabel(),
        },
      ]);
    }, 650);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F4F7F5] min-h-dvh">
      {/* Top Header */}
      <div className="sticky top-0 z-20 bg-white border-b border-slate-100">
        <div className="flex items-center justify-between px-4 h-13">
          <button
            type="button"
            onClick={onBack}
            className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center text-slate-800 cursor-pointer"
            aria-label="뒤로가기"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-center">
            <div className="text-sm font-extrabold text-slate-900">{listing.seller_name}</div>
            <div className="text-[11px] text-[#0B6E4F] font-semibold flex items-center justify-center gap-0.5 tabular-nums">
              <Thermometer className="w-3 h-3" /> 37.8°C · 보통 5분 이내 응답
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowScheduleModal(true)}
            className="px-2.5 py-1.5 rounded-xl bg-[#E6F4EA] text-[#0B6E4F] text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <CalendarClock className="w-3.5 h-3.5" />
            약속잡기
          </button>
        </div>

        {/* Listing Summary Strip */}
        <div className="px-4 py-2.5 bg-slate-50/80 border-t border-slate-100 flex items-center gap-3">
          <SafeImage
            src={listing.image_url}
            alt={listing.title}
            className="w-11 h-11 rounded-xl object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-slate-900 truncate">{listing.title}</div>
            <div className="text-xs font-extrabold text-[#0B6E4F] tabular-nums mt-0.5">
              {formatPriceKRW(listing.price_krw)}
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 space-y-3 overflow-y-auto">
        {messages.map((msg) => {
          if (msg.sender === 'system') {
            return (
              <div key={msg.id} className="text-center my-2">
                <span className="inline-block bg-slate-200/70 text-slate-600 text-[11px] font-medium px-3 py-1 rounded-full">
                  {msg.text}
                </span>
              </div>
            );
          }

          const isMe = msg.sender === 'me';

          return (
            <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
              {msg.appointmentCard ? (
                <div className="max-w-[280px] bg-white rounded-2xl border border-[#0B6E4F]/30 shadow-sm overflow-hidden">
                  <div className="bg-[#0B6E4F] text-white px-3.5 py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      <DoorClosed className="w-4 h-4 text-[#A7F3D0]" />
                      {msg.appointmentCard.method}
                    </div>
                    <span className="text-[11px] text-[#A7F3D0] flex items-center gap-0.5 font-semibold">
                      <Check className="w-3 h-3" /> 전송됨
                    </span>
                  </div>
                  <div className="p-3.5 space-y-1.5 text-xs">
                    <div className="font-bold text-slate-900">
                      약속 시간: {msg.appointmentCard.timeLabel}
                    </div>
                    <div className="text-slate-600 flex items-start gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#0B6E4F] shrink-0 mt-0.5" />
                      <span>{msg.appointmentCard.location}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${
                    isMe
                      ? 'bg-[#0B6E4F] text-white rounded-br-sm'
                      : 'bg-white text-slate-800 border border-slate-100 rounded-bl-sm shadow-2xs'
                  }`}
                >
                  {msg.text}
                </div>
              )}
              <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.time}</span>
            </div>
          );
        })}
      </div>

      {/* Bottom Quick Chips & Input */}
      <div className="bg-white border-t border-slate-100 px-3 pt-2.5 pb-4 space-y-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {QUICK_REPLIES.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => sendMessage(chip)}
              className="px-3 py-1.5 rounded-xl bg-[#E6F4EA] hover:bg-[#d5ecdc] text-[#0B6E4F] text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(inputText);
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setShowScheduleModal(true)}
            className="min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer"
            title="문고리 나눔 약속 카드 보내기"
          >
            <DoorClosed className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="메시지를 입력하세요..."
            className="flex-1 h-11 px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0B6E4F]"
          />
          <button
            type="submit"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-[#0B6E4F] hover:bg-[#095940] text-white flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="보내기"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Appointment Card Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50">
          <form
            onSubmit={handleSendAppointmentCard}
            className="w-full max-w-[430px] bg-white rounded-t-3xl p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">
                문고리 비대면 나눔 약속 카드
              </h3>
              <button
                type="button"
                onClick={() => setShowScheduleModal(false)}
                className="text-xs font-semibold text-slate-500 cursor-pointer"
              >
                취소
              </button>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">방문 예정 시간</label>
              <input
                type="text"
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">비대면 나눔 장소</label>
              <input
                type="text"
                value={scheduleLocation}
                onChange={(e) => setScheduleLocation(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900"
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[48px] rounded-2xl bg-[#0B6E4F] text-white font-bold text-sm cursor-pointer"
            >
              약속 카드 발송하기
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
