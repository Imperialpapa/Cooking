import { Currency, TastingTier, VirtueKey } from '../types/game';

/**
 * Formats internal game currency units into either KRW (₩) or USD ($).
 * 1 internal unit = ₩100 = $0.10 so all prices & dish earnings feel natural
 * in both Korean Won (e.g. ₩14,000 ~ ₩36,000) and US Dollars (e.g. $14 ~ $36).
 */
export function formatMoney(units: number, currency: Currency): string {
  if (currency === 'KRW') {
    const krw = Math.round(units * 100);
    return `₩${krw.toLocaleString('ko-KR')}`;
  }
  const usd = units / 10;
  if (Number.isInteger(usd)) {
    return `$${usd.toLocaleString('en-US')}`;
  }
  return `$${usd.toFixed(2)}`;
}

export function withEulReul(word: string): string {
  const trimmed = word.trim();
  if (!trimmed) return word;
  const code = trimmed.charCodeAt(trimmed.length - 1);
  if (code >= 0xac00 && code <= 0xd7a3) {
    const hasBatchim = (code - 0xac00) % 28 !== 0;
    return `${trimmed}${hasBatchim ? '을' : '를'}`;
  }
  return `${trimmed}를`;
}

export const UI_TEXT = {
  en: {
    gameTitle: 'The Simmer Hour',
    chapter1Label: 'Chapter 1 · First Flame',
    purse: 'Purse',
    insight: 'Insight',
    sound: 'Sound',
    muted: 'Muted',
    titleBtn: 'Title',
    langToggle: '한국어',
    virtueShort: {
      palate: 'PAL',
      patience: 'PAT',
      presence: 'PRE',
      craft: 'CRF',
    } as Record<VirtueKey, string>,
    virtueInfo: {
      palate: {
        name: 'Palate',
        desc: 'Deepens flavor intuition & boosts tasting match resonance.',
      },
      patience: {
        name: 'Patience',
        desc: 'Widens simmer sweet-spots & enriches Tenderness on every dish.',
      },
      presence: {
        name: 'Presence',
        desc: 'Unlocks empathetic dialogue choices & raises emotional bond.',
      },
      craft: {
        name: 'Craft',
        desc: 'Refines technique & raises dish Craftsmanship & synergy impact.',
      },
    },
    title: {
      kicker: 'A Narrative Culinary & Character Growth RPG',
      tagline:
        'Seven cedar stools under an elevated train track. Open 9:00 PM to 2:00 AM. Cook for the things people cannot say aloud.',
      pillars: [
        {
          title: '1. Listen & Craft',
          desc: 'Spot emotional Craving Clues and compose dishes across 6 Flavor Axes.',
        },
        {
          title: '2. Tactile Flame',
          desc: 'Chop, simmer, and season by hand — every edge shapes the dish’s soul.',
        },
        {
          title: '3. Grow & Restore',
          desc: 'Source at Twilight Market, upgrade Noren, and grow Sora’s 4 Virtues.',
        },
        {
          title: '4. Breakthrough Plates',
          desc: 'Chain 3-course flavor symphonies during pivotal emotional climaxes.',
        },
      ],
      startNew: 'Slide Open the Shutter (Chapter 1)',
      resume: 'Resume Saved Night',
    },
    counter: {
      seatedAtCounter: 'Seated at the Counter',
      ageLabel: 'Age',
      cravingClues: 'Craving Clues',
      clueEmpty: (name: string) =>
        `Listen closely as ${name} speaks — emotional cravings will shimmer into your notebook here.`,
      clueNoted: (hint: string) => `Craving Clue noted: ${hint}`,
      clueNotebook: (hint: string) => `Notebook Clue: ${hint}`,
      continueBtn: 'Continue',
      openWorkbench: 'Open Recipe Workbench →',
      openBreakthrough: 'Compose 3-Course Breakthrough →',
      closeShutterJournal: 'Close Shutter · After-Hours Journal →',
      firstBiteSuffix: 'First Bite',
    },
    workbench: {
      heading: (name: string) => `Compose Tonight’s Dish for ${name}`,
      subtitle:
        'Every ingredient and cooking style shifts the emotional flavor profile. Pair harmonious ingredients to spark a Flavor Synergy.',
      step1: '1. Choose Vessel & Base',
      step2: (count: number) =>
        `2. Pick Two Primary Ingredients (${count}/2 selected)`,
      step3: '3. Choose Flame & Method',
      step4: '4. Finishing Garnish',
      blueprint: 'Dish Blueprint',
      finishedWith: (garnish: string) => `Finished with ${garnish}`,
      radarHint: (name: string) =>
        `Dashed axes highlight ${name}’s discovered cravings`,
      synergyUnlocked: (name: string) => `Synergy Unlocked: ${name}`,
      guestClues: (name: string) => `${name}’s Clues`,
      startCooking: 'Step Behind the Flame',
    },
    cooking: {
      kicker: 'Behind the Flame · Tactile Kitchen',
      methodLabel: 'Method',
      step1: '1. Knife Prep',
      step2: '2. Heat & Simmer',
      step3: '3. Seasoning & Finish',
      prepPrompt:
        'Tap [CHOP] or Space as the blade glides through the golden notch.',
      prepSub:
        'Precise cuts elevate Clarity & Craft · Rustic cuts add Warmth & Nostalgia.',
      prepPerfect: 'Clean Slice! Crisp & deliberate.',
      prepGood: 'Steady Cut — nice rhythm.',
      prepRustic: 'Rustic Cut — warm home-style edges!',
      chopBtn: (done: number) => `CHOP (${done}/5) · [Space]`,
      knifeCanvasLabel: (done: number) => `Knife Rhythm · Cuts ${done}/5`,
      heatPrompt: (pct: number) =>
        `Hold Flame to keep the gauge in the glowing band (${pct}%)`,
      holdFlameBtn: 'HOLD FLAME · [Space]',
      heatSweet: 'SWEET SPOT',
      heatHot: 'SEARING',
      heatLow: 'GENTLE',
      seasonPrompt:
        'Drop Salt, Aroma, and Garnish as the golden droplet crosses center.',
      seasonSub: 'Drop 3 finishing touches near Harmony to complete the plate.',
      seasonSteps: ['Pinch of Sea Salt', 'Aromatic Infusion'],
      seasonSpotOn: (name: string) => `${name} — Spot-on harmony!`,
      seasonBold: (name: string) => `${name} — Bold, expressive hand.`,
      finishBtn: (done: number) => `FINISH (${done}/3) · [Space]`,
      subtle: 'Subtle',
      harmony: 'Harmony',
      bold: 'Bold',
      dishReady: (score: number) => `Dish Ready · Craftsmanship ${score}%`,
      serveBtn: 'Serve Across the Counter →',
    },
    market: {
      kicker: (night: number) => `Twilight Market · Night ${night} Prep`,
      heading: 'Alleyway Vendors Before Sundown',
      subtitle:
        'Source seasonal coastal ingredients before sliding open Noren’s shutter at 9:00 PM.',
      purse: 'Kitchen Purse:',
      inPantry: 'In Pantry',
      stockPantry: (price: string) => `Stock Pantry · ${price}`,
      openDiner: (night: number) => `Hang the Noren & Open for Night ${night} →`,
    },
    breakthrough: {
      kicker: 'Pillar D · Breakthrough Plate (Three-Course Synergy)',
      heading: 'Compose Kenji’s Three-Movement Encore',
      subtitle:
        'Pair a Starter, Heart, and Aftertaste whose emotional flavors chain together into a resonance melody. Reach 95+ Resonance to awaken Kenji’s coastal jazz memory!',
      projected: 'Projected Resonance',
      col1: '1st Movement · Starter',
      col2: '2nd Movement · Heart',
      col3: '3rd Movement · Aftertaste',
      pts: (n: number) => `${n} pts`,
      needsMarket: '🔒 Needs Market Stock',
      activeChains: (n: number) => `Active Flavor Chains (${n})`,
      bonusPts: (n: number) => `+${n} Resonance`,
      lockIn: 'Lock In Three-Course Harmony',
      proceed: 'Now Compose & Cook the Centerpiece Dish →',
    },
    journal: {
      kicker: (night: number) =>
        `After-Hours Journal · 2:00 AM · Night ${night} Complete`,
      tierTitles: {
        transcendent: 'Transcendent Resonance',
        resonant: 'Deeply Resonant',
        comforting: 'Warm & Comforting',
        mismatched: 'An Honest Lesson',
      } as Record<TastingTier, string>,
      match: 'Match',
      bond: (name: string) => `${name} Bond`,
      earned: 'Earned',
      grandmaNote: 'Grandmother Mei’s Margin Note',
      soraEntry: 'Sora’s 2:00 AM Entry',
      virtuesTitle: 'Sora’s Four Culinary Virtues',
      insightAvail: (n: number) => `${n} Insight Available`,
      grow: 'Grow',
      upgradesTitle: 'Restore & Upgrade Noren',
      purse: 'Purse:',
      owned: 'Owned',
      tomorrowHint: (next: number) =>
        `Tomorrow: Twilight Market & Night ${next}`,
      epilogueHint: 'Close the ledger & read Chapter 1 Epilogue',
      beginNext: (next: number) => `Begin Night ${next} →`,
      viewEpilogue: 'View Chapter 1 Epilogue →',
    },
    epilogue: {
      kicker: 'Chapter 1 Complete · First Flame',
      heading: 'The Lantern Stays Lit',
      subtitle:
        'Sora opened Noren knowing only the speed of fine-dining kitchens — and discovered a slower, deeper craft measured in warmth, listening, and people who come back when it rains.',
      bond: 'Bond',
      ledgerTitle: 'Sora’s Chapter 1 Ledger',
      nightPrefix: (n: number) => `Night ${n}:`,
      replayBtn: 'Play Chapter 1 Again (Try New Dishes & Choices)',
    },
    traits: {
      'Crisp Precision': 'Crisp Precision',
      'Rustic Heart': 'Rustic Heart',
      'Smoky Edge': 'Smoky Edge',
      'Velvet Simmer': 'Velvet Simmer',
      'Steady Hearth': 'Steady Hearth',
      'Balanced Finish': 'Balanced Finish',
    } as Record<string, string>,
  },
  ko: {
    gameTitle: '더 시머 아워',
    chapter1Label: '제1장 · 첫 번째 불꽃',
    purse: '자금',
    insight: '깨달음',
    sound: '소리',
    muted: '음소거',
    titleBtn: '타이틀',
    langToggle: 'EN',
    virtueShort: {
      palate: '미각',
      patience: '인내',
      presence: '경청',
      craft: '기예',
    } as Record<VirtueKey, string>,
    virtueInfo: {
      palate: {
        name: '미각 (Palate)',
        desc: '풍미에 대한 직관을 깊게 하고 시식 공명도를 높입니다.',
      },
      patience: {
        name: '인내 (Patience)',
        desc: '약불 조리의 적정 구간을 넓히고 모든 요리의 부드러움을 더합니다.',
      },
      presence: {
        name: '경청 (Presence)',
        desc: '공감 깊은 대화 선택지를 열고 손님과의 유대를 깊게 합니다.',
      },
      craft: {
        name: '기예 (Craft)',
        desc: '손기술을 다듬어 요리의 정교함과 시너지 효과를 끌어올립니다.',
      },
    },
    title: {
      kicker: '서사 중심 심야 요리 & 성장 RPG',
      tagline:
        '고가 철길 아래 일곱 자리의 삼나무 카운터. 밤 9시부터 새벽 2시까지, 차마 말로 꺼내지 못한 마음을 위해 불을 켭니다.',
      pillars: [
        {
          title: '1. 경청과 조합',
          desc: '대화 속 감정의 단서를 포착해 6가지 풍미 축으로 요리를 설계하세요.',
        },
        {
          title: '2. 손끝의 불길',
          desc: '칼질·화력·간 맞추기를 직접 손으로 — 살짝 그을린 끝마저 이야기가 됩니다.',
        },
        {
          title: '3. 성장과 복원',
          desc: '황혼 시장에서 제철 식재료를 구하고, 노렌과 소라의 4가지 덕목을 키우세요.',
        },
        {
          title: '4. 돌파의 한 상',
          desc: '결정적인 밤, 3코스 풍미 연쇄로 닫힌 마음의 문을 여는 앙코르를 완성하세요.',
        },
      ],
      startNew: '셔터를 올리고 개점하기 (제1장)',
      resume: '저장된 밤 이어하기',
    },
    counter: {
      seatedAtCounter: '카운터의 손님',
      ageLabel: '세',
      cravingClues: '마음의 단서',
      clueEmpty: (name: string) =>
        `${name}의 이야기에 귀를 기울여 보세요 — 말 속에 숨은 감정의 단서가 수첩에 기록됩니다.`,
      clueNoted: (hint: string) => `마음의 단서 기록됨: ${hint}`,
      clueNotebook: (hint: string) => `수첩 단서: ${hint}`,
      continueBtn: '다음',
      openWorkbench: '레시피 작업대 열기 →',
      openBreakthrough: '3코스 돌파의 한 상 구성하기 →',
      closeShutterJournal: '셔터 내리기 · 새벽 2시 일지 →',
      firstBiteSuffix: '첫 한입',
    },
    workbench: {
      heading: (name: string) => `${withEulReul(name)} 위한 오늘 밤의 요리`,
      subtitle:
        '식재료와 조리법 하나하나가 요리의 감정선을 바꿉니다. 잘 어울리는 두 재료를 조합해 풍미 시너지를 일으켜 보세요.',
      step1: '1. 그릇과 베이스 선택',
      step2: (count: number) => `2. 주재료 2가지 선택 (${count}/2 선택됨)`,
      step3: '3. 화력과 조리법 선택',
      step4: '4. 마무리 고명',
      blueprint: '요리 설계도',
      finishedWith: (garnish: string) => `마무리: ${garnish}`,
      radarHint: (name: string) =>
        `점선 축은 ${name}의 대화에서 발견한 갈망을 뜻합니다`,
      synergyUnlocked: (name: string) => `풍미 시너지 발동: ${name}`,
      guestClues: (name: string) => `${name}의 단서`,
      startCooking: '불 앞으로 서기',
    },
    cooking: {
      kicker: '불 앞의 시간 · 손맛 주방',
      methodLabel: '조리법',
      step1: '1. 칼질 리듬',
      step2: '2. 화력과 뭉근한 불',
      step3: '3. 간 맞추기와 마무리',
      prepPrompt:
        '칼날이 황금 눈금을 지날 때 [칼질] 버튼이나 Space 키를 누르세요.',
      prepSub:
        '정교한 칼질은 맑음·기예를, 투박한 손길은 온기·향수를 더해 줍니다.',
      prepPerfect: '깔끔한 칼질! 선명하고 단정합니다.',
      prepGood: '안정적인 손길 — 좋은 리듬이에요.',
      prepRustic: '투박한 손칼질 — 따뜻한 집밥의 결이 살아나요!',
      chopBtn: (done: number) => `칼질 (${done}/5) · [Space]`,
      knifeCanvasLabel: (done: number) => `칼질 리듬 · ${done}/5회`,
      heatPrompt: (pct: number) =>
        `불 올리기를 길게 눌러 빛나는 적정 구간을 유지하세요 (${pct}%)`,
      holdFlameBtn: '불 올리기 (꾹 누르기) · [Space]',
      heatSweet: '적정 화력',
      heatHot: '강한 불향',
      heatLow: '은근한 약불',
      seasonPrompt:
        '황금 물방울이 중앙을 지날 때 소금·향·고명을 3번 떨어뜨리세요.',
      seasonSub: '조화 구간 근처에서 3번 마무리하면 요리가 완성됩니다.',
      seasonSteps: ['천일염 한 꼬집', '향미유 한 방울'],
      seasonSpotOn: (name: string) => `${name} — 완벽한 균형이에요!`,
      seasonBold: (name: string) => `${name} — 개성 있고 대담한 손맛!`,
      finishBtn: (done: number) => `마무리 (${done}/3) · [Space]`,
      subtle: '은은함',
      harmony: '조화',
      bold: '진함',
      dishReady: (score: number) => `요리 완성 · 완성도 ${score}%`,
      serveBtn: '카운터 너머로 내어드리기 →',
    },
    market: {
      kicker: (night: number) => `황혼 시장 · ${night}일차 영업 준비`,
      heading: '해 질 녘 골목 상인들',
      subtitle:
        '밤 9시에 노렌의 셔터를 올리기 전, 바닷가 골목의 제철 식재료를 장만하세요.',
      purse: '주방 자금:',
      inPantry: '보유 중',
      stockPantry: (price: string) => `식재료 구매 · ${price}`,
      openDiner: (night: number) => `노렌을 걸고 ${night}일차 영업 시작 →`,
    },
    breakthrough: {
      kicker: '제4축 · 돌파의 한 상 (3코스 풍미 연쇄)',
      heading: '겐지 어르신을 위한 3악장 앙코르',
      subtitle:
        '전채·중심·여운의 세 코스를 감정의 흐름대로 연결해 풍미 연쇄를 일으키세요. 공명도 95 이상을 달성하면 겐지 어르신의 바닷가 재즈 기억이 깨어납니다!',
      projected: '예상 공명도',
      col1: '제1악장 · 전채 (Starter)',
      col2: '제2악장 · 중심 (Heart)',
      col3: '제3악장 · 여운 (Aftertaste)',
      pts: (n: number) => `${n}점`,
      needsMarket: '🔒 시장 식재료 필요',
      activeChains: (n: number) => `발동된 풍미 연쇄 (${n})`,
      bonusPts: (n: number) => `+${n} 공명`,
      lockIn: '3코스 하모니 확정하기',
      proceed: '이제 중심 요리를 직접 조합하고 조리하기 →',
    },
    journal: {
      kicker: (night: number) =>
        `새벽 2시의 일지 · ${night}일차 영업 마감`,
      tierTitles: {
        transcendent: '마음을 꿰뚫은 공명',
        resonant: '깊은 울림',
        comforting: '따뜻한 위로',
        mismatched: '솔직한 배움',
      } as Record<TastingTier, string>,
      match: '공명도',
      bond: (name: string) => `${name} 유대`,
      earned: '매출',
      grandmaNote: '메이 할머니의 여백 메모',
      soraEntry: '소라의 새벽 2시 기록',
      virtuesTitle: '소라의 네 가지 요리 덕목',
      insightAvail: (n: number) => `사용 가능한 깨달음 ${n}`,
      grow: '성장',
      upgradesTitle: '노렌 주방 복원 & 업그레이드',
      purse: '자금:',
      owned: '보유 중',
      tomorrowHint: (next: number) =>
        `내일: 황혼 시장과 ${next}일차 영업`,
      epilogueHint: '장부를 덮고 제1장 에필로그 읽기',
      beginNext: (next: number) => `${next}일차 밤 시작하기 →`,
      viewEpilogue: '제1장 에필로그 보기 →',
    },
    epilogue: {
      kicker: '제1장 완료 · 첫 번째 불꽃',
      heading: '등불은 꺼지지 않는다',
      subtitle:
        '파인 다이닝의 속도만 알던 소라는 노렌의 일곱 자리 앞에서 비로소 깨달았습니다. 진짜 요리는 온기와 경청, 그리고 비 오는 밤 다시 찾아오는 사람들로 완성된다는 것을.',
      bond: '유대',
      ledgerTitle: '소라의 제1장 요리 기록부',
      nightPrefix: (n: number) => `${n}일차:`,
      replayBtn: '제1장 다시 플레이 (다른 요리와 선택지 시도)',
    },
    traits: {
      'Crisp Precision': '정교한 손결',
      'Rustic Heart': '투박한 정감',
      'Smoky Edge': '은은한 불향',
      'Velvet Simmer': '뭉근한 온기',
      'Steady Hearth': '안정된 화력',
      'Balanced Finish': '완벽한 마무리',
    } as Record<string, string>,
  },
};
