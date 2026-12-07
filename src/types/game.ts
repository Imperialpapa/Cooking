export type Language = 'en' | 'ko';

export type Currency = 'USD' | 'KRW';

export type FlavorAxis =
  | 'warmth'
  | 'nostalgia'
  | 'clarity'
  | 'spark'
  | 'tenderness'
  | 'craft';

export type FlavorProfile = Record<FlavorAxis, number>;

export type VirtueKey = 'palate' | 'patience' | 'presence' | 'craft';

export type Virtues = Record<VirtueKey, number>;

export type GuestId = 'haru' | 'elena' | 'kenji' | 'sora';

export type PortraitMood =
  | 'neutral'
  | 'guarded'
  | 'soft'
  | 'surprised'
  | 'moved'
  | 'warm';

export type GamePhase =
  | 'title'
  | 'market'
  | 'counter'
  | 'workbench'
  | 'cooking'
  | 'tasting'
  | 'breakthrough'
  | 'journal'
  | 'epilogue';

export interface DishBase {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  icon: string;
  flavors: Partial<FlavorProfile>;
  idealTemp: number; // 0..100 for simmer minigame
  tempTolerance: number;
}

export interface Ingredient {
  id: string;
  name: string;
  category: 'protein' | 'produce' | 'pantry';
  description: string;
  emotionalNote: string;
  icon: string;
  flavors: Partial<FlavorProfile>;
  cost: number;
  unlockedByDefault: boolean;
  tags: string[];
}

export interface CookingMethod {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  flavors: Partial<FlavorProfile>;
  targetHeat: number; // 25..82
  chopStyle: 'precise' | 'rustic';
}

export interface Garnish {
  id: string;
  name: string;
  description: string;
  icon: string;
  flavors: Partial<FlavorProfile>;
  tags: string[];
}

export interface FlavorSynergy {
  id: string;
  name: string;
  description: string;
  requiredIds: string[];
  bonus: Partial<FlavorProfile>;
}

export interface CookingPerformance {
  prepScore: number; // 0..100
  prepStyle: 'precise' | 'rustic';
  heatScore: number; // 0..100
  heatTendency: 'gentle' | 'balanced' | 'scorched';
  seasoningScore: number; // 0..100
  overallScore: number; // 0..100
  traits: string[];
}

export interface CraftedDish {
  title: string;
  base: DishBase;
  ingredients: Ingredient[];
  method: CookingMethod;
  garnish: Garnish;
  flavors: FlavorProfile;
  synergies: FlavorSynergy[];
  performance?: CookingPerformance;
}

export interface CravingClue {
  id: string;
  guestId: GuestId;
  quote: string;
  hint: string;
  favoredAxes: FlavorAxis[];
  favoredTraits?: string[];
  avoidAxes?: FlavorAxis[];
}

export interface DialogueChoice {
  id: string;
  text: string;
  virtueReq?: { key: VirtueKey; min: number };
  virtueGain?: { key: VirtueKey; amount: number };
  bondDelta?: number;
  flagSet?: string;
  responseLines: DialogueLine[];
}

export interface DialogueLine {
  speaker: GuestId | 'narrator' | 'grandmother';
  speakerName: string;
  mood?: PortraitMood;
  text: string;
  clueId?: string;
  choices?: DialogueChoice[];
}

export type TastingTier = 'transcendent' | 'resonant' | 'comforting' | 'mismatched';

export interface TastingEvaluation {
  tier: TastingTier;
  matchScore: number; // 0..100
  highlights: string[];
  bondGain: number;
  insightGain: number;
  yenEarned: number;
}

export interface KitchenUpgrade {
  id: string;
  name: string;
  cost: number;
  description: string;
  effectText: string;
  icon: string;
}

export interface MarketVendorItem {
  ingredientId: string;
  vendorName: string;
  vendorQuote: string;
  price: number;
  nightAvailable: number;
}

export interface CourseCard {
  id: string;
  slot: 'starter' | 'heart' | 'aftertaste';
  name: string;
  subtitle: string;
  description: string;
  primaryAxis: FlavorAxis;
  secondaryAxis: FlavorAxis;
  basePower: number;
  tag: string;
  requiresIngredientId?: string;
}

export interface BreakthroughResolution {
  courses: CourseCard[];
  chains: { name: string; description: string; bonus: number }[];
  totalResonance: number;
  passed: boolean;
}

export interface JournalEntry {
  night: number;
  title: string;
  guestId: GuestId;
  dishTitle: string;
  tier: TastingTier;
  grandmotherNote: string;
  soraReflection: string;
}

export interface GameState {
  night: number; // 1, 2, 3
  phase: GamePhase;
  virtues: Virtues;
  yen: number;
  insight: number;
  unlockedIngredientIds: string[];
  ownedUpgradeIds: string[];
  discoveredClueIds: string[];
  guestBonds: Record<'haru' | 'elena' | 'kenji', number>;
  storyFlags: Record<string, boolean>;
  currentGuest: 'haru' | 'elena' | 'kenji';
  activeDraftDish: CraftedDish | null;
  lastEvaluation: TastingEvaluation | null;
  breakthroughResult: BreakthroughResolution | null;
  journalEntries: JournalEntry[];
  audioMuted: boolean;
  language: Language;
  currency: Currency;
}
