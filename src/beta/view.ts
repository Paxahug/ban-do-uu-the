import type { Profile, Question, QuizVersion } from './contract';

export type BetaScreen = 'landing' | 'question' | 'result';
export type InterestState = 'idle' | 'pending' | 'saved' | 'error';

export interface BetaViewProps {
  screen: BetaScreen;
  saved: 'progress' | 'result' | null;
  oldVersion: boolean;
  question: Question;
  position: number;
  total: number;
  selected: string | undefined;
  profile: Profile | undefined;
  leaders: readonly string[];
  offerSample: QuizVersion['offerSample'];
  interest: InterestState;
  shareUrl: string;
  onStart: () => void;
  onResume: () => void;
  onExit: () => void;
  onPrevious: () => void;
  onSelect: (id: string) => void;
  onNext: () => void;
  onInterest: () => void;
  onDownload: () => void;
  onShare: () => void;
  onOfferVisible: () => void;
}
