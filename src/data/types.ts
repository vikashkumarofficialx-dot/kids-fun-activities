export type Locale = "en" | "hi";

export interface LocalizedText {
  en: string;
  hi: string;
}

export type Pillar = "play" | "learn" | "create" | "explore";

export type AgeGroup = "4-5" | "5-6" | "6-8";

export type MessLevel = "none" | "low" | "washable";

export type SpaceType = "indoor" | "balcony" | "outdoor";

export type SupervisionLevel = "independent" | "together" | "grandparent";

export type MaterialId =
  | "none"
  | "paper"
  | "crayons"
  | "steel-dabba"
  | "dal-rice"
  | "newspaper"
  | "dupatta-cushions"
  | "bottle-caps"
  | "leaves-twigs"
  | "chalk"
  | "tape-scissors"
  | "spices-kitchen"
  | "water-bowl"
  | "cardboard";

export interface MaterialItem {
  id: MaterialId;
  label: LocalizedText;
  emoji: string;
}

export interface Activity {
  id: string;
  slug: string;
  title: LocalizedText;
  tagline: LocalizedText;
  pillar: Pillar;
  ages: AgeGroup[];
  durationMinutes: number;
  prepMinutes: number;
  messLevel: MessLevel;
  space: SpaceType[];
  supervision: SupervisionLevel;
  materials: MaterialId[];
  materialsNote: LocalizedText;
  steps: LocalizedText[];
  learningSkill: LocalizedText;
  parentPrompt: LocalizedText;
  hindiTwist: LocalizedText;
  safetyNote?: LocalizedText;
  illustrationKey:
    | "drums"
    | "sorting"
    | "origami"
    | "tent"
    | "bazaar"
    | "shadow"
    | "leaf-art"
    | "caps"
    | "spice"
    | "rangoli"
    | "obstacle"
    | "treasure"
    | "water"
    | "story"
    | "plant"
    | "dance"
    | "puppet"
    | "balance"
    | "cloud"
    | "rhythm";
  featured?: boolean;
  festivalSlug?: string;
}

export interface BridgeChallenge {
  id: string;
  slug: string;
  screenTrigger: LocalizedText;
  offlineMission: LocalizedText;
  title: LocalizedText;
  durationMinutes: number;
  ages: AgeGroup[];
  materials: MaterialId[];
  steps: LocalizedText[];
  transitionTip: LocalizedText;
  linkedGameSlug?: string;
  pillar: Pillar;
}

export type WorksheetKind =
  | "swar-trace"
  | "alphabet-match"
  | "fruit-count"
  | "rangoli-pattern"
  | "home-shapes"
  | "mango-maze"
  | "shadow-match"
  | "festival-plate"
  | "stepping-numbers"
  | "kitchen-hunt"
  | "hindi-two-letter"
  | "feelings-weather"
  | "line-tracing"
  | "hindi-vyanjan-trace"
  | "vowel-sounds"
  | "single-addition"
  | "simple-subtraction"
  | "compare-more-less"
  | "clock-time"
  | "hindi-matra-aa"
  | "hindi-ginti"
  | "odd-one-out"
  | "sentence-build"
  | "india-seasons-evs";

export type ClassLevel = "nursery" | "lkg" | "ukg" | "class-1" | "class-2";

export type WorksheetTopic =
  | "english"
  | "hindi"
  | "maths"
  | "logic"
  | "creativity"
  | "evs-culture";

export interface Worksheet {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  category: "literacy" | "math" | "logic" | "creativity" | "culture";
  topic: WorksheetTopic;
  classes: ClassLevel[];
  ages: AgeGroup[];
  durationMinutes: number;
  kind: WorksheetKind;
  parentTip: LocalizedText;
  skillTag: LocalizedText;
  festivalSlug?: string;
}

export interface MiniGameMeta {
  id: string;
  slug: "varnamala-match" | "ginti-bazaar" | "rangoli-symmetry" | "jungle-memory";
  title: LocalizedText;
  subtitle: LocalizedText;
  ages: AgeGroup[];
  durationMinutes: number;
  skillTag: LocalizedText;
  accent: "coral" | "teal" | "marigold" | "plum";
  bridgeSlug: string;
  parentGoal: LocalizedText;
}

export interface FestivalPack {
  id: string;
  slug: string;
  name: LocalizedText;
  season: LocalizedText;
  accent: "coral" | "teal" | "marigold" | "plum" | "sky";
  shortStory: LocalizedText;
  ecoTip: LocalizedText;
  conversationQuestion: LocalizedText;
  activitySlugs: string[];
  worksheetSlugs: string[];
  illustration: "diya" | "colors" | "rakhi" | "tricolor" | "kite" | "flute";
}

export interface ParentGuide {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  readMinutes: number;
  topic: "screen-time" | "routines" | "indian-context" | "learning";
  takeaways: LocalizedText[];
  sections: Array<{
    heading: LocalizedText;
    body: LocalizedText;
  }>;
  actionChallenge: LocalizedText;
}

export interface StickerDef {
  id: string;
  name: LocalizedText;
  threshold: number;
  color: string;
  icon: "marigold" | "peacock" | "kite" | "diya" | "mango" | "lotus" | "tabla" | "butterfly";
}

export interface UserProgressState {
  favorites: string[];
  completedActivityIds: string[];
  completedBridgeIds: string[];
  completedGameSlugs: string[];
  completedDates: string[]; // YYYY-MM-DD local dates
  lastCompletedDate: string | null;
}

export interface FinderFilters {
  age: AgeGroup | "all";
  maxMinutes: number | "all";
  space: SpaceType | "all";
  messLevel: MessLevel | "all";
  pillar: Pillar | "all";
  selectedMaterials: MaterialId[];
  query: string;
}
