import {
  CalendarDayPick,
  CollectionBin,
  HousingType,
  Listing,
  QuizQuestion,
  ScanAnalysis,
  WasteType,
} from '../types/bunrifit';

export const NEIGHBORHOOD_OPTIONS = [
  '인천광역시 미추홀구 용현동',
  '인천광역시 미추홀구 학익동',
  '인천광역시 연수구 송도1동',
  '서울특별시 마포구 연남동',
  '서울특별시 관악구 낙성대동',
];

export const CAMPUS_ZONE_PRESETS = [
  '용현동 힐스테이트 301동 앞 분리수거장',
  '인하대 후문 CU 앞',
  '용현 SK스카이뷰 105동 문고리',
  '용현시장 입구 공영주차장 앞',
];

export const URGENCY_BADGE_PRESETS = [
  'AI 상태 양호 인증',
  '오늘 20:00 수거 전 급처 나눔',
  '오늘 저녁 문고리 비대면 가능',
  '미사용 새상품급',
];

export const INITIAL_LISTINGS: Listing[] = [
  {
    id: 1001,
    title: '미사용 민트 보온 텀블러 500ml (세척·소독 완료)',
    price_krw: 0,
    category: '무료나눔',
    seller_name: '민트그린맘',
    campus_zone: '용현동 힐스테이트 301동 앞 분리수거장',
    urgency_badge: '오늘 20:00 수거 전 급처 나눔',
    image_url: '/src/assets/images/market_tumbler_bottle_1796129692981.jpg',
    created_at: new Date(Date.now() - 18 * 60000).toISOString(),
  },
  {
    id: 1002,
    title: '화이트 LED 책상 스탠드 (밝기 3단 조절, 정상작동)',
    price_krw: 5000,
    category: '알뜰판매',
    seller_name: '인하공대생',
    campus_zone: '인하대 후문 CU 앞',
    urgency_badge: 'AI 상태 양호 인증',
    image_url: '/src/assets/images/market_desk_lamp_1796129692370.jpg',
    created_at: new Date(Date.now() - 47 * 60000).toISOString(),
  },
  {
    id: 1003,
    title: '이동식 3단 철제 트롤리 수납선반 (분리배출함 활용 굿)',
    price_krw: 8000,
    category: '알뜰판매',
    seller_name: '용현살림꾼',
    campus_zone: '용현 SK스카이뷰 105동 문고리',
    urgency_badge: 'AI 상태 양호 인증',
    image_url: '/src/assets/images/market_ikea_shelf_1796129692540.jpg',
    created_at: new Date(Date.now() - 130 * 60000).toISOString(),
  },
  {
    id: 1004,
    title: '대나무 뚜껑 투명 유리 밀폐용기 3종 세트',
    price_krw: 0,
    category: '무료나눔',
    seller_name: '에코주부',
    campus_zone: '용현동 힐스테이트 301동 앞 분리수거장',
    urgency_badge: '오늘 저녁 문고리 비대면 가능',
    image_url: '/src/assets/images/market_glass_jars_1796129692552.jpg',
    created_at: new Date(Date.now() - 210 * 60000).toISOString(),
  },
  {
    id: 1005,
    title: '세라믹 핸드드립 커피 서버 세트 (원두 내릴 분 구해요)',
    price_krw: 3000,
    category: '알뜰판매',
    seller_name: '연남브루어',
    campus_zone: '용현시장 입구 공영주차장 앞',
    urgency_badge: 'AI 상태 양호 인증',
    image_url: '/src/assets/images/market_coffee_dripper_1796129692795.jpg',
    created_at: new Date(Date.now() - 320 * 60000).toISOString(),
  },
  {
    id: 1006,
    title: '이사 박스나 종이 쇼핑백 5장 정도 나눔 요청드려요',
    price_krw: 0,
    category: '나눔요청',
    seller_name: '자취새내기',
    campus_zone: '인하대 후문 CU 앞',
    urgency_badge: '오늘 저녁 수령 가능',
    image_url: '/src/assets/images/market_ikea_shelf_1796129692540.jpg',
    created_at: new Date(Date.now() - 480 * 60000).toISOString(),
  },
];

export const RECYCLING_QUIZZES: QuizQuestion[] = [
  {
    id: 1,
    question: '고춧가루·기름 얼룩이 지워지지 않는 빨간 배달 플라스틱 용기는 어디에 버릴까요?',
    options: ['깨끗이 헹궈서 플라스틱 분리배출', '종량제 봉투(일반쓰레기)로 배출'],
    correctIndex: 1,
    explanation:
      '물로 씻어도 지워지지 않는 오염·착색 플라스틱은 재활용 공정을 방해하므로 일반 종량제 봉투에 버려야 해요.',
    points: 15,
  },
  {
    id: 2,
    question: '카페·마트 영수증(감열지)은 종이류로 분리배출해도 될까요?',
    options: ['네, 종이류에 모아서 배출해요', '아니요, 일반쓰레기(종량제)로 버려요'],
    correctIndex: 1,
    explanation:
      '영수증은 화학 약품이 코팅된 감열지여서 종이로 재활용할 수 없어요. 반드시 일반쓰레기로 배출해 주세요.',
    points: 15,
  },
  {
    id: 3,
    question: '투명 페트병을 배출할 때 올바른 순서로 맞는 것은?',
    options: ['내용물 비우고 헹군 뒤 라벨 제거·압착', '라벨 붙인 채로 일반 플라스틱에 함께 배출'],
    correctIndex: 0,
    explanation:
      '투명 페트병은 의류 원사로 재활용되는 고품질 자원이에요. 라벨을 떼고 찌그러뜨려 뚜껑을 닫아 전용 수거함에 넣어주세요.',
    points: 15,
  },
];

export const SCAN_PRESETS: Record<string, ScanAnalysis> = {
  pet: {
    id: 'pet',
    itemName: '투명 생수·음료 페트병 (PET)',
    categoryBadge: '투명페트 전용 분리배출',
    disposalMethod: '세척 후 라벨 제거 · 전용 수거함 배출',
    canShareOnMarket: false,
    suggestedTitle: '깨끗하게 모은 다회용 공병 10개 나눔',
    suggestedCategory: '무료나눔',
    suggestedPrice: 0,
    suggestedUrgency: '오늘 20:00 수거 전 급처 나눔',
    carbonSavedKg: 0.42,
    cautionNote: '유색 페트병·일회용 플라스틱 컵과 섞이지 않게 투명 페트병 전용함에 배출해 주세요.',
    steps: [
      { step: 1, title: '내용물 비우고 가볍게 헹구기', detail: '이물질이 남지 않도록 물로 1회 세척합니다.' },
      { step: 2, title: '비닐 라벨 완전히 떼어내기', detail: '접착제나 비닐 라벨을 분리해 비닐류로 배출합니다.' },
      { step: 3, title: '찌그러뜨린 뒤 뚜껑 닫기', detail: '부피를 줄이고 뚜껑은 닫아서 투명페트함에 넣습니다.' },
    ],
  },
  plastic: {
    id: 'plastic',
    itemName: '배달 플라스틱·다회용기',
    categoryBadge: '플라스틱 분리배출 / 오염 시 종량제',
    disposalMethod: '세척 후 플라스틱 분리배출 (착색 시 일반쓰레기)',
    canShareOnMarket: true,
    suggestedTitle: '미사용 다회용 밀폐 플라스틱 용기 세트',
    suggestedCategory: '무료나눔',
    suggestedPrice: 0,
    suggestedUrgency: 'AI 상태 양호 인증',
    carbonSavedKg: 0.65,
    cautionNote: '세척 후에도 붉은 기름 얼룩이 지워지지 않으면 일반 종량제 봉투에 배출해야 합니다.',
    steps: [
      { step: 1, title: '음식물 잔여물·기름기 세척하기', detail: '주방세제와 따뜻한 물로 기름막을 제거합니다.' },
      { step: 2, title: '비닐 실링(덮개) 및 스티커 제거', detail: '용기 테두리에 남은 비닐 접착면을 완전히 떼어냅니다.' },
      { step: 3, title: '건조 후 플라스틱 수거함 배출', detail: '재질 표시(PP/PE) 확인 후 플라스틱함에 넣습니다.' },
    ],
  },
  appliance: {
    id: 'appliance',
    itemName: '소형 생활가전 · LED 스탠드',
    categoryBadge: '상태 양호 · 동네 나눔 강력 추천',
    disposalMethod: '재사용 마켓 나눔 또는 소형가전 전용 수거함',
    canShareOnMarket: true,
    suggestedTitle: '작동 양호 미니 LED 스탠드 / 소형가전',
    suggestedCategory: '무료나눔',
    suggestedPrice: 0,
    suggestedUrgency: 'AI 상태 양호 인증',
    carbonSavedKg: 2.8,
    cautionNote: '고장 나지 않은 소형 가전은 버리기 전 동네 이웃에게 나누면 폐기물 수수료를 아낄 수 있어요.',
    steps: [
      { step: 1, title: '전원 작동 및 파손 여부 확인', detail: '정상 작동하면 동네나눔 마켓으로 10초 만에 공유하세요.' },
      { step: 2, title: '고장 시 소형가전 전용함 이용', detail: '주민센터·단지 내 폐가전 수거함에 배출하면 무료입니다.' },
      { step: 3, title: '건전지·배터리는 반드시 분리', detail: '내장 건전지는 폐건전지함에 따로 분리배출해야 합니다.' },
    ],
  },
  glass: {
    id: 'glass',
    itemName: '투명 유리병 · 밀폐 유리용기',
    categoryBadge: '유리류 분리배출 / 상태 양호 시 나눔',
    disposalMethod: '뚜껑 분리 후 유리병 수거함 (내열유리는 종량제)',
    canShareOnMarket: true,
    suggestedTitle: '세척 완료 투명 유리 밀폐용기 나눔',
    suggestedCategory: '무료나눔',
    suggestedPrice: 0,
    suggestedUrgency: '오늘 저녁 문고리 비대면 가능',
    carbonSavedKg: 1.15,
    cautionNote: '깨진 유리, 도자기, 내열유리 냄비 뚜껑은 재활용이 불가하므로 불연성 마대에 버려주세요.',
    steps: [
      { step: 1, title: '금속·플라스틱 뚜껑 분리하기', detail: '뚜껑은 재질별로 고철 또는 플라스틱으로 나눕니다.' },
      { step: 2, title: '내부 세척 및 물기 제거', detail: '병 안의 내용물을 비우고 깨끗하게 헹굽니다.' },
      { step: 3, title: '깨지지 않게 유리병함에 배출', detail: '상태가 좋은 밀폐용기는 동네 마켓에서 인기가 많아요.' },
    ],
  },
  tumbler: {
    id: 'tumbler',
    itemName: '스테인리스 텀블러 · 보온병',
    categoryBadge: '재사용 가능 · 동네 나눔 추천',
    disposalMethod: '나눔 우선 추천 / 폐기 시 고철·플라스틱 분리',
    canShareOnMarket: true,
    suggestedTitle: '깨끗한 스테인리스 보온 텀블러 무료나눔',
    suggestedCategory: '무료나눔',
    suggestedPrice: 0,
    suggestedUrgency: 'AI 상태 양호 인증',
    carbonSavedKg: 1.9,
    cautionNote: '실리콘 패킹과 플라스틱 뚜껑을 분리해야 올바른 재활용이 가능합니다.',
    steps: [
      { step: 1, title: '뚜껑과 실리콘 패킹 분리', detail: '플라스틱 뚜껑과 고무 패킹을 본체와 따로 떼어냅니다.' },
      { step: 2, title: '동네 이웃 나눔 먼저 고려하기', detail: '미사용·상태 양호 텀블러는 마켓에 올리면 바로 거래돼요.' },
      { step: 3, title: '본체는 고철(캔류)로 배출', detail: '폐기 시 스테인리스 본체는 캔·고철류 수거함에 넣습니다.' },
    ],
  },
};

export function inferScanFromFilename(filename: string): ScanAnalysis {
  const lower = filename.toLowerCase();
  if (lower.includes('lamp') || lower.includes('light') || lower.includes('가전') || lower.includes('스탠드')) {
    return SCAN_PRESETS.appliance;
  }
  if (lower.includes('glass') || lower.includes('jar') || lower.includes('유리')) {
    return SCAN_PRESETS.glass;
  }
  if (lower.includes('tumbler') || lower.includes('bottle_metal') || lower.includes('텀블러')) {
    return SCAN_PRESETS.tumbler;
  }
  if (lower.includes('box') || lower.includes('plastic') || lower.includes('용기')) {
    return SCAN_PRESETS.plastic;
  }
  return SCAN_PRESETS.pet;
}

const WEEKDAYS_KO = ['일', '월', '화', '수', '목', '금', '토'];

export function buildDecember2026Calendar(housingType: HousingType): CalendarDayPick[] {
  // Dec 1, 2026 is Tuesday (index 2: 화)
  const days: CalendarDayPick[] = [];
  for (let day = 1; day <= 31; day++) {
    const weekdayIdx = (2 + (day - 1)) % 7;
    const weekday = WEEKDAYS_KO[weekdayIdx];
    const types: WasteType[] = [];

    if (housingType === '아파트·오피스텔') {
      // Apartments: Daily general/food, Mon/Wed/Fri/Sun recycle, Thu PET special, 2nd/4th Sat bulky
      if (weekdayIdx === 1 || weekdayIdx === 3 || weekdayIdx === 5 || weekdayIdx === 0) {
        types.push('recycle');
      }
      if (weekdayIdx !== 6) {
        types.push('food');
      }
      if (weekdayIdx === 2 || weekdayIdx === 4 || weekdayIdx === 6) {
        types.push('general');
      }
      if (day === 12 || day === 26) {
        types.push('bulky');
      }
    } else {
      // Villa / Single / Studio: Sun/Tue/Thu general & food, Mon/Wed/Fri recycle, Sat bulky
      if (weekdayIdx === 1 || weekdayIdx === 3 || weekdayIdx === 5) {
        types.push('recycle');
      }
      if (weekdayIdx === 0 || weekdayIdx === 2 || weekdayIdx === 4) {
        types.push('food');
        types.push('general');
      }
      if (weekdayIdx === 6) {
        types.push('bulky');
      }
    }

    if (types.length === 0) {
      types.push('general');
    }

    let todayPickTitle = '일반 종량제 · 음식물 배출일';
    let todayPickItems = ['규격 종량제 봉투', '물기 뺀 음식물 쓰레기'];
    let tip = '배출 시간 전 문 앞에 두면 수거 지연이나 과태료 대상이 될 수 있어요.';

    if (types.includes('recycle') && types.includes('food')) {
      todayPickTitle = '재활용·투명페트 + 음식물 배출일';
      todayPickItems = ['라벨 뗀 투명 페트병', '세척한 플라스틱·캔·유리', '물기 짠 음식물 쓰레기'];
      tip = '투명 페트병은 일반 플라스틱과 섞지 말고 투명 봉투에 따로 담아주세요.';
    } else if (types.includes('recycle')) {
      todayPickTitle = '재활용·투명페트 집중 수거일';
      todayPickItems = ['투명 페트병(라벨 제거)', '종이류·택배 상자(테이프 제거)', '비닐류·스티로폼'];
      tip = '택배 상자는 송장과 테이프를 모두 떼고 펼쳐서 배출해야 재활용률이 높아져요.';
    } else if (types.includes('bulky')) {
      todayPickTitle = '대형 폐기물 · 소형가전 예약 수거일';
      todayPickItems = ['사전 신고 필증 부착 대형가구', '고장 난 소형가전(무료 수거)'];
      tip = '아직 쓸 만한 소형 가구·가전은 폐기 수수료 내기 전에 동네나눔에 먼저 올려보세요!';
    }

    days.push({
      day,
      weekday,
      types,
      todayPickTitle,
      todayPickItems,
      disposalWindow: housingType === '아파트·오피스텔' ? '당일 19:00 ~ 23:00' : '일몰 후 20:00 ~ 24:00',
      tip,
    });
  }
  return days;
}

export const COLLECTION_BINS: CollectionBin[] = [
  {
    id: 'bin-1',
    name: '용현1·4동 행정복지센터 스마트 수거함',
    category: '폐건전지·형광등',
    distanceMeters: 140,
    walkMinutes: 2,
    address: '인천 미추홀구 독배로 311 정문 우측',
    hours: '24시간 상시 이용 가능',
    acceptedItems: ['폐건전지(AA/AAA/버튼형)', '폐형광등(파손 주의)', '휴대폰 보조배터리'],
    xPercent: 48,
    yPercent: 42,
    directions: [
      '힐스테이트 정문에서 독배로 방면으로 80m 직진',
      '횡단보도 건넌 뒤 행정복지센터 정문 오른쪽 에코부스 도착',
    ],
  },
  {
    id: 'bin-2',
    name: '힐스테이트 301동 옆 소형가전 에코스테이션',
    category: '소형가전',
    distanceMeters: 95,
    walkMinutes: 1,
    address: '용현동 힐스테이트 301동 분리수거장 맞은편',
    hours: '매일 06:00 ~ 23:00',
    acceptedItems: ['전기포트·토스터기', '헤어드라이기·선풍기', '충전 케이블·이어폰'],
    xPercent: 32,
    yPercent: 58,
    directions: [
      '301동 중앙 현관 앞 보행로를 따라 50m 이동',
      '재활용 분리수거장 우측 초록색 소형가전 전용함 확인',
    ],
  },
  {
    id: 'bin-3',
    name: '인하대 후문 나눔 의류수거함',
    category: '의류수거함',
    distanceMeters: 310,
    walkMinutes: 5,
    address: '인천 미추홀구 인하로 77번길 코너',
    hours: '24시간 상시 이용 가능',
    acceptedItems: ['깨끗한 외투·티셔츠', '가방·모자', '짝이 맞는 운동화·구두'],
    xPercent: 72,
    yPercent: 34,
    directions: [
      '용현사거리에서 인하대 후문 먹자골목 방향으로 220m 이동',
      'CU 편의점 왼쪽 골목 진입 후 40m 앞 민트색 의류함 도착',
    ],
  },
  {
    id: 'bin-4',
    name: '용현시장 공영주차장 폐건전지·아이스팩함',
    category: '폐건전지·형광등',
    distanceMeters: 420,
    walkMinutes: 6,
    address: '인천 미추홀구 용정공원로 33 주차장 입구',
    hours: '매일 07:00 ~ 22:00',
    acceptedItems: ['폐건전지 10개당 새 건전지 교환(평일)', '젤타입 아이스팩', '폐형광등'],
    xPercent: 64,
    yPercent: 72,
    directions: [
      '용정근린공원 산책로를 따라 남쪽으로 300m 이동',
      '공영주차장 관리실 옆 분리수거 존 이용',
    ],
  },
  {
    id: 'bin-5',
    name: 'SK스카이뷰 105동 앞 의류·소형가전함',
    category: '의류수거함',
    distanceMeters: 260,
    walkMinutes: 4,
    address: '용현동 SK스카이뷰 105동 어린이놀이터 뒤편',
    hours: '매일 06:00 ~ 23:00',
    acceptedItems: ['계절 의류·이불 제외 천류', '에코백·커튼', '상태 양호 소형 잡화'],
    xPercent: 24,
    yPercent: 28,
    directions: [
      '단지 서측 보행자 출입구 통과 후 105동 방면 150m 직진',
      '놀이터 옆 분리배출 구역 끝편 위치',
    ],
  },
];
