export type DimensionKey =
  | 'creative'
  | 'logic'
  | 'social'
  | 'intrapersonal'
  | 'execution'
  | 'intuition';

export type QuizStage = 'free' | 'pro';

export interface QuizOption {
  id: string;
  text: string;
  dimension: DimensionKey;
  score: number;
  secondaryDimension?: DimensionKey;
  secondaryScore?: number;
}

export interface QuizQuestion {
  id: number;
  stage: QuizStage;
  context: string;
  question: string;
  options: QuizOption[];
}

export interface DimensionMeta {
  key: DimensionKey;
  indexLabel: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  strengthTitle: string;
  strengthDetail: string;
  blindSpotTitle: string;
  blindSpotDetail: string;
  blindSpotFix: string;
}

export interface ArchetypeProfile {
  primaryDimension: DimensionKey;
  code: string;
  title: string;
  shortDesc: string;
  teaserInsight: string;
  deepSummary: string;
  signatureQuote: string;
  rarityText: string;
}

export interface SideHustleItem {
  id: string;
  title: string;
  category: string;
  primaryDimensions: [DimensionKey, DimensionKey];
  incomeRange: string;
  startupCost: string;
  channels: string;
  whyItFits: string;
  weekOneAction: string;
}

export interface ScoredDimension {
  key: DimensionKey;
  meta: DimensionMeta;
  rawScore: number;
  percentage: number;
}

export interface MatchedSideHustle extends SideHustleItem {
  matchPercent: number;
}

export interface QuizReport {
  stageCompleted: QuizStage;
  answeredCount: number;
  dimensions: ScoredDimension[];
  sortedDimensions: ScoredDimension[];
  primary: ScoredDimension;
  secondary: ScoredDimension;
  tertiary: ScoredDimension;
  blindSpot: ScoredDimension;
  secondBlindSpot: ScoredDimension;
  archetype: ArchetypeProfile;
  hybridTitle: string;
  topSideHustles: MatchedSideHustle[];
}

export type CardThemeId = 'emerald' | 'editorial' | 'midnight';

export interface FunnelTopicPreview {
  id: string;
  title: string;
  hookHeadline: string;
  priceLabel: string;
  status: 'active' | 'template';
  sampleQuestion: string;
  targetAudience: string;
  viralChannel: string;
}
