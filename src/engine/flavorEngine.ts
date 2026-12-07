import { FLAVOR_SYNERGIES, INGREDIENTS } from '../data/culinary';
import {
  getFlavorMeta,
  localizeBase,
  localizeIngredient,
  localizeSynergy,
} from '../i18n/culinaryKo';
import { UI_TEXT } from '../i18n';
import {
  BreakthroughResolution,
  CookingMethod,
  CookingPerformance,
  CourseCard,
  CraftedDish,
  CravingClue,
  DishBase,
  FlavorAxis,
  FlavorProfile,
  FlavorSynergy,
  Garnish,
  Ingredient,
  Language,
  TastingEvaluation,
  TastingTier,
  Virtues,
} from '../types/game';

export const FLAVOR_AXES: FlavorAxis[] = [
  'warmth',
  'nostalgia',
  'clarity',
  'spark',
  'tenderness',
  'craft',
];

export function emptyProfile(): FlavorProfile {
  return {
    warmth: 0,
    nostalgia: 0,
    clarity: 0,
    spark: 0,
    tenderness: 0,
    craft: 0,
  };
}

function addPartial(target: FlavorProfile, partial?: Partial<FlavorProfile>) {
  if (!partial) return;
  for (const axis of FLAVOR_AXES) {
    if (partial[axis]) {
      target[axis] += partial[axis]!;
    }
  }
}

export function findSynergies(ingredients: Ingredient[]): FlavorSynergy[] {
  const ids = new Set(ingredients.map((i) => i.id));
  return FLAVOR_SYNERGIES.filter((syn) =>
    syn.requiredIds.every((req) => ids.has(req))
  );
}

export function generateDishTitle(
  base: DishBase,
  ingredients: Ingredient[],
  method: CookingMethod,
  lang: Language = 'en'
): string {
  if (lang === 'ko') {
    const locBase = localizeBase(base, 'ko');
    const lead = ingredients[0]
      ? localizeIngredient(ingredients[0], 'ko').shortName
      : '특선';
    const second = ingredients[1]
      ? localizeIngredient(ingredients[1], 'ko').shortName
      : '';
    const methodWord =
      method.id === 'slow-simmer'
        ? '뭉근히 끓인'
        : method.id === 'high-sear'
          ? '불향 입힌'
          : method.id === 'clear-steep'
            ? '맑게 우린'
            : '윤기 나게 졸인';
    if (second && second !== lead) {
      return `${methodWord} ${lead}·${second} ${locBase.name}`;
    }
    return `${methodWord} ${lead} ${locBase.name}`;
  }

  const lead = ingredients[0]?.name.split(' ').slice(-1)[0] ?? 'House';
  const second = ingredients[1]?.name.split(' ').slice(-1)[0];
  const methodWord =
    method.id === 'slow-simmer'
      ? 'Slow-Simmered'
      : method.id === 'high-sear'
        ? 'Flame-Kissed'
        : method.id === 'clear-steep'
          ? 'Clear-Steeped'
          : 'Hearth-Glazed';
  if (second && second !== lead) {
    return `${methodWord} ${lead} & ${second} ${base.name}`;
  }
  return `${methodWord} ${lead} ${base.name}`;
}

export function composeDish(
  base: DishBase,
  ingredients: Ingredient[],
  method: CookingMethod,
  garnish: Garnish,
  ownedUpgradeIds: string[],
  virtues: Virtues,
  performance?: CookingPerformance,
  lang: Language = 'en'
): CraftedDish {
  const flavors = emptyProfile();
  addPartial(flavors, base.flavors);
  for (const ing of ingredients) {
    addPartial(flavors, ing.flavors);
  }
  addPartial(flavors, method.flavors);
  addPartial(flavors, garnish.flavors);

  const synergies = findSynergies(ingredients);
  for (const syn of synergies) {
    addPartial(flavors, syn.bonus);
  }

  if (ownedUpgradeIds.includes('cast-iron-donabe')) {
    flavors.warmth += 2;
  }
  if (ownedUpgradeIds.includes('forged-santoku')) {
    flavors.craft += 2;
  }
  if (ownedUpgradeIds.includes('vinyl-player')) {
    flavors.tenderness += 2;
  }

  flavors.craft += Math.floor(virtues.craft / 2);
  flavors.tenderness += Math.floor(virtues.patience / 2);

  if (performance) {
    if (performance.prepStyle === 'precise' && performance.prepScore >= 70) {
      flavors.clarity += 2;
      flavors.craft += 2;
    } else if (performance.prepStyle === 'rustic') {
      flavors.nostalgia += 2;
      flavors.warmth += 1;
    }

    if (performance.heatTendency === 'gentle' && performance.heatScore >= 65) {
      flavors.tenderness += 3;
    } else if (performance.heatTendency === 'scorched') {
      flavors.nostalgia += 3;
      flavors.spark += 2;
    } else if (performance.heatScore >= 75) {
      flavors.warmth += 2;
      flavors.craft += 2;
    }

    if (performance.seasoningScore >= 80) {
      flavors.craft += 2;
      flavors.clarity += 1;
    }
  }

  for (const axis of FLAVOR_AXES) {
    flavors[axis] = Math.min(20, Math.max(0, Math.round(flavors[axis])));
  }

  return {
    title: generateDishTitle(base, ingredients, method, lang),
    base,
    ingredients,
    method,
    garnish,
    flavors,
    synergies,
    performance,
  };
}

export function evaluateDishForGuest(
  dish: CraftedDish,
  clues: CravingClue[],
  virtues: Virtues,
  ownedUpgradeIds: string[],
  lang: Language = 'en'
): TastingEvaluation {
  const highlights: string[] = [];
  const favoredCounts: Partial<Record<FlavorAxis, number>> = {};
  const avoidedAxes = new Set<FlavorAxis>();
  const favoredTraits = new Set<string>();

  for (const clue of clues) {
    for (const axis of clue.favoredAxes) {
      favoredCounts[axis] = (favoredCounts[axis] ?? 0) + 1;
    }
    for (const av of clue.avoidAxes ?? []) {
      avoidedAxes.add(av);
    }
    for (const tr of clue.favoredTraits ?? []) {
      favoredTraits.add(tr);
    }
  }

  let rawScore = 30;
  for (const [axis, weight] of Object.entries(favoredCounts) as [
    FlavorAxis,
    number,
  ][]) {
    const val = dish.flavors[axis];
    rawScore += Math.min(val, 16) * (2.3 + weight * 0.65);
    if (val >= 9) {
      const axisLabel = getFlavorMeta(axis, lang).label;
      highlights.push(
        lang === 'ko'
          ? `깊은 '${axisLabel}'의 풍미가 말하지 못한 마음을 어루만졌습니다.`
          : `Deep ${axis} resonated with what they couldn't say aloud.`
      );
    }
  }

  for (const av of avoidedAxes) {
    if (dish.flavors[av] >= 12 && (favoredCounts[av] ?? 0) === 0) {
      rawScore -= 12;
      const axisLabel = getFlavorMeta(av, lang).label;
      highlights.push(
        lang === 'ko'
          ? `'${axisLabel}'이 조금 과해 손님이 바라던 편안함보다 다소 격식 있게 느껴졌습니다.`
          : `A touch too heavy on ${av} — slightly formal for what their heart needed.`
      );
    }
  }

  const perf = dish.performance;
  if (perf) {
    rawScore += perf.overallScore * 0.22;
    for (const trait of perf.traits) {
      if (favoredTraits.has(trait)) {
        rawScore += 10;
        const localizedTrait = UI_TEXT[lang].traits[trait] ?? trait;
        highlights.push(
          lang === 'ko'
            ? `"${localizedTrait}" 마무리가 고요한 기억을 깨웠습니다!`
            : `The "${trait}" finish unlocked a quiet memory!`
        );
      }
    }
  }

  if (dish.synergies.length > 0) {
    rawScore += dish.synergies.length * 9;
    const synNames = dish.synergies
      .map((s) => localizeSynergy(s, lang).name)
      .join(' + ');
    highlights.push(
      lang === 'ko'
        ? `풍미 시너지: ${synNames}`
        : `Flavor Synergy: ${synNames}`
    );
  }

  rawScore += virtues.presence * 1.5 + virtues.palate * 1.5;

  const matchScore = Math.max(18, Math.min(100, Math.round(rawScore)));

  let tier: TastingTier = 'comforting';
  if (matchScore >= 86) tier = 'transcendent';
  else if (matchScore >= 70) tier = 'resonant';
  else if (matchScore >= 52) tier = 'comforting';
  else tier = 'mismatched';

  const baseBond =
    tier === 'transcendent'
      ? 32
      : tier === 'resonant'
        ? 24
        : tier === 'comforting'
          ? 16
          : 10;

  const vinylMultiplier = ownedUpgradeIds.includes('vinyl-player') ? 1.15 : 1;
  const bondGain = Math.round(baseBond * vinylMultiplier);
  const insightGain =
    tier === 'transcendent' ? 3 : tier === 'resonant' ? 2 : 1;
  const yenEarned =
    tier === 'transcendent'
      ? 260
      : tier === 'resonant'
        ? 210
        : tier === 'comforting'
          ? 165
          : 130;

  if (highlights.length === 0) {
    highlights.push(
      lang === 'ko'
        ? '평가 없이 따뜻하게 내어드린 정직한 심야의 한 그릇.'
        : 'Warm, honest late-night cooking served without judgment.'
    );
  }

  return {
    tier,
    matchScore,
    highlights,
    bondGain,
    insightGain,
    yenEarned,
  };
}

export function resolveBreakthroughSequence(
  starter: CourseCard,
  heart: CourseCard,
  aftertaste: CourseCard,
  virtues: Virtues,
  lang: Language = 'en'
): BreakthroughResolution {
  const courses = [starter, heart, aftertaste];
  const chains: { name: string; description: string; bonus: number }[] = [];

  let total = starter.basePower + heart.basePower + aftertaste.basePower;

  if (
    starter.tag === 'clean-opening' &&
    (heart.primaryAxis === 'craft' || heart.primaryAxis === 'tenderness')
  ) {
    chains.push({
      name: lang === 'ko' ? '맑게 비워낸 서곡' : 'Cleared Palate Prelude',
      description:
        lang === 'ko'
          ? '유자·다시마의 맑음이 마음을 고요히 비워, 중심 요리의 깊이가 1.5배로 울려 퍼집니다.'
          : 'Yuzu-kelp clarity quiets the mind so the heirloom heart lands with 1.5x depth.',
      bonus: 18,
    });
    total += 18;
  } else if (
    starter.tag === 'tidal-bridge' &&
    heart.tag === 'heirloom-soul'
  ) {
    chains.push({
      name: lang === 'ko' ? '바닷가 재즈 카덴차' : 'Coastal Jazz Cadence',
      description:
        lang === 'ko'
          ? '항구 바지락과 할머니의 가쓰오부시가 콘트라베이스와 트롬본처럼 완벽한 화음을 이룹니다.'
          : 'Harbor clams and Grandmother’s shaved bonito harmonize like bass and trombone.',
      bonus: 24,
    });
    total += 24;
  } else if (
    starter.tag === 'hearth-primer' &&
    heart.tag === 'deep-comfort'
  ) {
    chains.push({
      name: lang === 'ko' ? '아궁이의 따뜻한 기억' : 'Warm Hearth Memory',
      description:
        lang === 'ko'
          ? '구운 대파의 달콤함이 뭉근한 수육의 부드러움으로 자연스럽게 이어집니다.'
          : 'Charred leek sweetness leads seamlessly into slow-braised tenderness.',
      bonus: 16,
    });
    total += 16;
  }

  if (
    (heart.primaryAxis === 'tenderness' ||
      heart.secondaryAxis === 'tenderness') &&
    aftertaste.tag === 'lingering-chord'
  ) {
    chains.push({
      name: lang === 'ko' ? '들리지 않는 앙코르' : 'The Unheard Encore',
      description:
        lang === 'ko'
          ? '부드러운 온기와 볶은 차의 향기가 숟가락을 내려놓은 뒤에도 길게 진동합니다.'
          : 'Soft heat and roasted tea vibrate long after the final spoon is set down.',
      bonus: 18,
    });
    total += 18;
  } else if (
    heart.primaryAxis === 'craft' &&
    aftertaste.tag === 'bittersweet-resolve'
  ) {
    chains.push({
      name: lang === 'ko' ? '쌉싸름한 선명함' : 'Bittersweet Clarity',
      description:
        lang === 'ko'
          ? '매실과 깻잎의 청량함이 그리운 기억을 슬픔이 아닌 맑은 추억으로 감싸 줍니다.'
          : 'Crisp plum & shiso frame old memories without letting sorrow overwhelm them.',
      bonus: 16,
    });
    total += 16;
  } else if (
    (heart.primaryAxis === 'warmth' || heart.secondaryAxis === 'nostalgia') &&
    aftertaste.tag === 'hearth-finale'
  ) {
    chains.push({
      name: lang === 'ko' ? '호박빛 등불의 여운' : 'Amber Lantern Echo',
      description:
        lang === 'ko'
          ? '브라운 버터와 참깨가 한 상의 끝을 잊지 못할 황금빛 온기로 봉인합니다.'
          : 'Brown butter and sesame seal the meal in golden, unforgettable warmth.',
      bonus: 15,
    });
    total += 15;
  }

  const virtueBonus =
    virtues.palate * 2 +
    virtues.patience * 2 +
    virtues.presence * 2 +
    virtues.craft * 2;
  if (virtueBonus > 0) {
    chains.push({
      name: lang === 'ko' ? '성장한 소라의 손길' : "Sora's Grown Hand",
      description:
        lang === 'ko'
          ? `소라의 미각·인내·경청·기예가 어우러져 +${virtueBonus}의 감정 공명을 더합니다.`
          : `Your Palate, Patience, Presence, and Craft add +${virtueBonus} emotional resonance.`,
      bonus: virtueBonus,
    });
    total += virtueBonus;
  }

  return {
    courses,
    chains,
    totalResonance: total,
    passed: total >= 95,
  };
}

export function getIngredientById(id: string): Ingredient | undefined {
  return INGREDIENTS.find((i) => i.id === id);
}
