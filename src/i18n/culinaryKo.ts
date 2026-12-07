import {
  CookingMethod,
  CourseCard,
  DishBase,
  FlavorAxis,
  FlavorSynergy,
  Garnish,
  Ingredient,
  KitchenUpgrade,
  Language,
  MarketVendorItem,
} from '../types/game';
import { FLAVOR_META } from '../data/culinary';

const FLAVOR_KO: Record<
  FlavorAxis,
  { label: string; short: string; meaning: string }
> = {
  warmth: {
    label: '온기',
    short: '온기',
    meaning: '포근함, 안도감, 집 불빛 같은 편안함',
  },
  nostalgia: {
    label: '향수',
    short: '향수',
    meaning: '살짝 그을린 불향, 흙내음, 익숙한 손맛의 기억',
  },
  clarity: {
    label: '맑음',
    short: '맑음',
    meaning: '투명한 육수, 상큼한 감귤향, 복잡한 머리를 비우는 시원함',
  },
  spark: {
    label: '생기',
    short: '생기',
    meaning: '산뜻한 향신료, 경쾌한 식감, 한 걸음 내딛게 하는 용기',
  },
  tenderness: {
    label: '부드러움',
    short: '부드',
    meaning: '오랜 인내, 녹아내리는 식감, 마음을 여는 다정함',
  },
  craft: {
    label: '기예',
    short: '기예',
    meaning: '겹겹이 쌓인 깊이, 정교한 손길, 조용한 자부심',
  },
};

const BASES_KO: Record<string, { name: string; subtitle: string; description: string }> = {
  'donabe-rice': {
    name: '돌솥밥',
    subtitle: '길들인 도나베 뚝배기',
    description: '바닥에 구수한 누룽지가 살짝 앉도록 뭉근히 지어낸 갓 지은 솥밥.',
  },
  'cedar-ramen': {
    name: '심야 육수 면',
    subtitle: '깊은 다시와 수타면',
    description: '안경에 김이 서릴 만큼 뜨끈하게 속을 데워 주는 향긋한 심야 국수.',
  },
  ochazuke: {
    name: '따뜻한 찻물밥',
    subtitle: '구수한 현미녹차 오차즈케',
    description: '고소한 볶은 차와 맑은 다시마 육수를 부어 술술 넘어가는 소박한 한 그릇.',
  },
  'home-curry': {
    name: '숙성 심야 카레',
    subtitle: '하룻밤 재운 수제 루',
    description: '모난 향신료가 둥글게 어우러질 때까지 밤새 끓여낸 깊고 부드러운 위로.',
  },
  'savory-pancake': {
    name: '철판 부침개',
    subtitle: '바삭하게 지진 오코노미',
    description: '달군 무쇠 철판 위에서 양배추와 반죽을 바삭하고 경쾌하게 지져낸 요리.',
  },
};

const INGREDIENTS_KO: Record<
  string,
  { name: string; shortName: string; description: string; emotionalNote: string }
> = {
  'pork-belly': {
    name: '간장 조림 삼겹살',
    shortName: '삼겹살',
    description: '할머니의 묵은 간장 양념에 입에서 녹을 듯 오래 졸여낸 부드러운 수육.',
    emotionalNote: '늦은 밤 현관등을 켜 두고 기다려 준 것 같은 맛.',
  },
  'aged-miso': {
    name: '삼나무 숙성 적된장',
    shortName: '적된장',
    description: '삼나무 통에서 2년간 묵혀 깊은 구수함을 품은 진한 된장.',
    emotionalNote: '꾸밈없이 든든하고, 서두르지 않는 정직한 깊이.',
  },
  'charred-scallion': {
    name: '직화 구이 대파',
    shortName: '구운 대파',
    description: '달콤한 겨울 대파를 직화 불길에 살짝 그을려 불향을 입힌 재료.',
    emotionalNote: '끝이 조금 타서 오히려 더 달콤해진 집밥의 향기.',
  },
  'soft-egg': {
    name: '반숙 간장 달걀',
    shortName: '반숙란',
    description: '미림과 구운 다시마 간장에 촉촉하게 재워낸 호박빛 반숙 달걀.',
    emotionalNote: '첫 숟가락에서 바로 전해지는 소박한 정성.',
  },
  'ginger-root': {
    name: '갓 간 햇생강',
    shortName: '햇생강',
    description: '내기 직전에 곱게 갈아 맑고 산뜻한 알싸함을 더하는 어린 생강.',
    emotionalNote: '자정의 안개를 바닷바람처럼 단숨에 걷어낸다.',
  },
  'dried-shiitake': {
    name: '해풍 건조 표고',
    shortName: '표고버섯',
    description: '찬물에 천천히 우려내 숲의 감칠맛을 고스란히 깨운 건표고.',
    emotionalNote: '그릇을 비운 뒤에도 한참을 남는 조용한 여운.',
  },
  kabocha: {
    name: '구운 단호박',
    shortName: '단호박',
    description: '꿀처럼 은은한 자연의 단맛이 포근하게 퍼지는 가을 단호박.',
    emotionalNote: '아무것도 묻지 않고 그저 따뜻하게 안아 주는 달콤함.',
  },
  'sesame-paste': {
    name: '맷돌 참깨 페이스트',
    shortName: '참깨',
    description: '고소하게 볶은 황금 참깨를 곱게 갈아 크림처럼 낸 진한 양념.',
    emotionalNote: '구수하고 차분하면서도 뜻밖의 존재감을 남긴다.',
  },
  'fresh-yuzu': {
    name: '옥상 정원 유자',
    shortName: '유자',
    description: '원예사 하나 씨가 옥상 화분에서 정성껏 기른 향긋한 산유자.',
    emotionalNote: '한밤중에 불어오는 한 줄기 햇살 같은 숨결.',
  },
  'lotus-root': {
    name: '아삭한 연근',
    shortName: '연근',
    description: '얇고 정갈하게 썰어 경쾌하게 부서지는 맑은 식감의 강연근.',
    emotionalNote: '깨끗한 선과 구조 — 또렷하고 단호한 활력.',
  },
  'wild-clams': {
    name: '항구 바지락',
    shortName: '바지락',
    description: '생선장수 타로 씨가 새벽 배에서 바로 건져 올린 싱싱한 바닷조개.',
    emotionalNote: '썰물 소리와 부두의 낡은 재즈 나팔처럼 잔잔히 울린다.',
  },
  'smoked-bonito': {
    name: '수제 대패 가쓰오부시',
    shortName: '가쓰오부시',
    description: '종이처럼 얇게 밀어낸 숙성 가다랑어포 — 메이 할머니의 비밀 재료.',
    emotionalNote: '오래 기억해 둔 화음처럼 가슴속에서 진동하는 온기.',
  },
};

const METHODS_KO: Record<string, { name: string; subtitle: string; description: string }> = {
  'slow-simmer': {
    name: '은근한 약불 졸임',
    subtitle: '잔잔한 불길 · 부드러움과 기다림',
    description: '냄비를 재촉하지 않고 재료들이 천천히 숨을 맞추게 둡니다.',
  },
  'high-sear': {
    name: '강불 직화 볶음',
    subtitle: '대담한 불길 · 구수한 불향과 활력',
    description: '센 불로 겉면을 빠르게 그을려 진한 향과 생기를 깨웁니다.',
  },
  'clear-steep': {
    name: '맑은 우림 & 데침',
    subtitle: '섬세한 온도 · 투명하고 깔끔한 결',
    description: '차분하고 정교한 손길로 산뜻한 향을 하나도 놓치지 않습니다.',
  },
  'hearth-braise': {
    name: '화로 윤기 조림',
    subtitle: '균형 잡힌 불길 · 깊고 정교한 기예',
    description: '양념이 호박빛 윤기로 감길 때까지 천천히 졸여냅니다.',
  },
};

const GARNISHES_KO: Record<string, { name: string; description: string }> = {
  'nori-sesame': {
    name: '구운 김 & 볶은 깨',
    description: '익숙한 집 식탁을 떠올리게 하는 고소한 마무리.',
  },
  'yuzu-ribbon': {
    name: '유자 껍질 채',
    description: '첫 숟가락 전 코끝을 스치는 산뜻한 감귤의 반짝임.',
  },
  'sansho-pepper': {
    name: '갓 빻은 산초 후추',
    description: '지친 어깨를 깨워 주는 알싸하고 상쾌한 여운.',
  },
  'brown-butter': {
    name: '고소한 브라운 버터',
    description: '부드럽게 감싸 안으며 길게 남는 포근한 풍미.',
  },
  'plum-shiso': {
    name: '매실 장아찌 & 깻잎 채',
    description: '새콤달콤한 맑음과 정갈한 풀향이 어우러진 마무리.',
  },
};

const SYNERGIES_KO: Record<string, { name: string; description: string }> = {
  'autumn-hearth': {
    name: '가을 아궁이',
    description: '숙성 적된장 + 건표고가 깊은 집밥의 온기를 깨웁니다.',
  },
  'grandmothers-hand': {
    name: '할머니의 손맛',
    description: '간장 삼겹살 + 반숙 달걀이 가족 같은 포근함을 전합니다.',
  },
  'midnight-clarity': {
    name: '자정의 맑음',
    description: '햇생강 + 유자가 머릿속 피로와 안개를 깨끗이 씻어냅니다.',
  },
  'crisp-blueprint': {
    name: '선명한 설계선',
    description: '아삭한 연근 + 햇생강이 또렷한 집중력과 용기를 불러일으킵니다.',
  },
  'ember-memory': {
    name: '그을린 역사 불빛',
    description: '구운 대파 + 적된장이 심야 골목의 그리운 온기를 되살립니다.',
  },
  'harbor-melody': {
    name: '항구의 선율',
    description: '바지락 + 수제 가쓰오부시가 오래된 재즈 나팔처럼 화음을 이룹니다.',
  },
  'velvet-lantern': {
    name: '비단 등불',
    description: '구운 단호박 + 맷돌 참깨가 가장 추운 밤마저 부드럽게 녹입니다.',
  },
};

const UPGRADES_KO: Record<
  string,
  { name: string; description: string; effectText: string }
> = {
  'cast-iron-donabe': {
    name: '잘 길들인 이가야키 뚝배기',
    description: '은근한 열기를 오랫동안 품어 주는 수제 도기 뚝배기.',
    effectText: '화력 적정 구간 +18% 확대 & 모든 요리 온기 +2.',
  },
  'forged-santoku': {
    name: '할머니의 청강 산토쿠 식칼',
    description: '소라의 손에 딱 맞게 다시 갈아낸 유서 깊은 주방 칼.',
    effectText: '칼질 리듬 판정 완화 & 모든 요리 기예 +2.',
  },
  'vinyl-player': {
    name: '따뜻한 카운터 LP 플레이어',
    description: '김이 피어오르는 천장 아래 1970년대 바닷가 재즈가 흐릅니다.',
    effectText: '모든 요리 부드러움 +2 & 시식 유대감 획득 +15%.',
  },
};

const MARKET_KO: Record<string, { vendorName: string; vendorQuote: string }> = {
  'fresh-yuzu': {
    vendorName: '하나 · 옥상 허브 원예사',
    vendorQuote:
      '“오늘 아침 첫서리를 맞은 유자야. 향만 맡아도 머리가 맑아지는 기분이지.”',
  },
  'lotus-root': {
    vendorName: '진 영감님 · 골목 건어물상',
    vendorQuote:
      '“얇게 썰어 내게, 소라. 온종일 도면만 들여다보는 사람에겐 아삭하고 또렷한 게 약이야.”',
  },
  'wild-clams': {
    vendorName: '타로 · 항구 생선장수',
    vendorQuote:
      '“동트기 전에 건져 올렸어. 겐지 어르신께 바다는 아직도 어르신 트롬본을 기억한다고 전해 줘.”',
  },
  'smoked-bonito': {
    vendorName: '진 영감님 · 골목 건어물상',
    vendorQuote:
      '“네 할머니가 다시마 포대 뒤에 숨겨 두신 마지막 덩어리란다. 네가 준비되면 건네주라더군.”',
  },
};

const BREAKTHROUGH_KO: Record<
  string,
  { name: string; subtitle: string; description: string }
> = {
  'starter-yuzu-dashi': {
    name: '김 오르는 유자 다시마 한 모금',
    subtitle: '전채 · 미각을 여는 첫 음',
    description: '감귤 향이 은은하게 감도는 맑은 다시마 육수를 작은 찻잔에 담았습니다.',
  },
  'starter-charred-leek': {
    name: '직화 겨울 대파 구이',
    subtitle: '전채 · 아궁이의 불씨',
    description: '달큼하게 그을린 대파에 따뜻한 된장과 참기름을 살짝 발랐습니다.',
  },
  'starter-clam-mist': {
    name: '항구 바지락 맑은 국물',
    subtitle: '전채 · 밀물의 울림',
    description: '바닷바람처럼 목을 부드럽게 데워 주는 깊은 조개 육수 한 잔.',
  },
  'heart-grandmother-dashi': {
    name: '메이 할머니의 가쓰오 돌솥밥',
    subtitle: '중심 · 대를 잇는 공명',
    description: '갓 밀어낸 가쓰오부시와 표고 육수를 머금어 뭉근히 지어낸 솥밥.',
  },
  'heart-braised-belly': {
    name: '부드러운 간장 삼겹 뚝배기',
    subtitle: '중심 · 깊은 위로',
    description: '나무 숟가락으로도 갈라질 만큼 오래 졸인 삼겹살과 반숙 달걀.',
  },
  'heart-ginger-noodles': {
    name: '호박빛 생강 심야 라멘',
    subtitle: '중심 · 따뜻한 리듬',
    description: '생강의 온기가 은은히 맥박처럼 퍼지는 황금빛 육수 국수.',
  },
  'after-roasted-tea': {
    name: '훈연 호지차와 꿀배 한 점',
    subtitle: '여운 · 조용한 메아리',
    description: '구수한 볶은 차에 부드럽게 졸인 배 한 조각을 곁들였습니다.',
  },
  'after-plum-granita': {
    name: '매실과 깻잎 냉차',
    subtitle: '여운 · 선명한 기억',
    description: '기억이 무겁지 않고 맑게 남도록 돕는 새콤쌉싸름한 한 모금.',
  },
  'after-brown-butter-mochi': {
    name: '참깨 브라운 버터 구운 떡',
    subtitle: '여운 · 등불의 온기',
    description: '겉은 바삭하게 굽고 고소한 버터와 소금을 입힌 따뜻한 마무리.',
  },
};

export function getFlavorMeta(axis: FlavorAxis, lang: Language) {
  const base = FLAVOR_META[axis];
  if (lang === 'en') return base;
  return { ...base, ...FLAVOR_KO[axis] };
}

export function localizeBase(base: DishBase, lang: Language) {
  if (lang === 'en' || !BASES_KO[base.id]) return base;
  return { ...base, ...BASES_KO[base.id] };
}

export function localizeIngredient(ing: Ingredient, lang: Language) {
  if (lang === 'en' || !INGREDIENTS_KO[ing.id]) {
    return { ...ing, shortName: ing.name.split(' ').slice(-1)[0] };
  }
  return { ...ing, ...INGREDIENTS_KO[ing.id] };
}

export function localizeMethod(method: CookingMethod, lang: Language) {
  if (lang === 'en' || !METHODS_KO[method.id]) return method;
  return { ...method, ...METHODS_KO[method.id] };
}

export function localizeGarnish(g: Garnish, lang: Language) {
  if (lang === 'en' || !GARNISHES_KO[g.id]) return g;
  return { ...g, ...GARNISHES_KO[g.id] };
}

export function localizeSynergy(s: FlavorSynergy, lang: Language) {
  if (lang === 'en' || !SYNERGIES_KO[s.id]) return s;
  return { ...s, ...SYNERGIES_KO[s.id] };
}

export function localizeUpgrade(u: KitchenUpgrade, lang: Language) {
  if (lang === 'en' || !UPGRADES_KO[u.id]) return u;
  return { ...u, ...UPGRADES_KO[u.id] };
}

export function localizeMarketItem(m: MarketVendorItem, lang: Language) {
  if (lang === 'en' || !MARKET_KO[m.ingredientId]) return m;
  return { ...m, ...MARKET_KO[m.ingredientId] };
}

export function localizeCourseCard(c: CourseCard, lang: Language) {
  if (lang === 'en' || !BREAKTHROUGH_KO[c.id]) return c;
  return { ...c, ...BREAKTHROUGH_KO[c.id] };
}
