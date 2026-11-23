import {
  ARCHETYPES,
  DIMENSION_ORDER,
  DIMENSIONS,
  QUIZ_QUESTIONS,
  SECONDARY_MODIFIERS,
  SIDE_HUSTLES,
} from '../data/quizData.ts';
import type {
  DimensionKey,
  MatchedSideHustle,
  QuizReport,
  QuizStage,
  ScoredDimension,
} from '../types/quiz.ts';

export function calculateQuizReport(
  answers: Record<number, string>,
  stageCompleted: QuizStage
): QuizReport {
  const rawScores: Record<DimensionKey, number> = {
    creative: 0,
    logic: 0,
    social: 0,
    intrapersonal: 0,
    execution: 0,
    intuition: 0,
  };

  let answeredCount = 0;

  for (const question of QUIZ_QUESTIONS) {
    const selectedOptionId = answers[question.id];
    if (!selectedOptionId) continue;

    const option = question.options.find((opt) => opt.id === selectedOptionId);
    if (!option) continue;

    answeredCount += 1;
    rawScores[option.dimension] += option.score;
    if (option.secondaryDimension && option.secondaryScore) {
      rawScores[option.secondaryDimension] += option.secondaryScore;
    }
  }

  // Determine peak score for clean relative normalization onto a 30-96 scale
  const maxRaw = Math.max(...Object.values(rawScores), 1);

  const dimensions: ScoredDimension[] = DIMENSION_ORDER.map((key) => {
    const raw = rawScores[key];
    // Blend relative strength with absolute coverage so radar shapes look expressive and honest
    const relativeRatio = raw / maxRaw;
    const expectedCeiling = stageCompleted === 'free' ? 9 : 26;
    const absoluteRatio = Math.min(1, raw / expectedCeiling);
    const blended = relativeRatio * 0.65 + absoluteRatio * 0.35;
    const percentage = Math.round(Math.min(96, Math.max(28, 28 + blended * 68)));

    return {
      key,
      meta: DIMENSIONS[key],
      rawScore: raw,
      percentage,
    };
  });

  const sortedDimensions = [...dimensions].sort((a, b) => {
    if (b.rawScore !== a.rawScore) return b.rawScore - a.rawScore;
    return b.percentage - a.percentage;
  });

  const primary = sortedDimensions[0];
  const secondary = sortedDimensions[1];
  const tertiary = sortedDimensions[2];
  const blindSpot = sortedDimensions[sortedDimensions.length - 1];
  const secondBlindSpot = sortedDimensions[sortedDimensions.length - 2];

  const archetype = ARCHETYPES[primary.key];
  const hybridTitle = `${archetype.title} ${SECONDARY_MODIFIERS[secondary.key]}`;

  // Score and rank side hustles by weighted match with the user's 6 dimensions
  const scoreMap = Object.fromEntries(
    dimensions.map((d) => [d.key, d.percentage])
  ) as Record<DimensionKey, number>;

  const matchedHustles: MatchedSideHustle[] = SIDE_HUSTLES.map((item) => {
    const [dimA, dimB] = item.primaryDimensions;
    const baseMatch = scoreMap[dimA] * 0.56 + scoreMap[dimB] * 0.44;
    // Slight bonus if exact top 2 pair matches
    const isExactTopPair =
      (dimA === primary.key && dimB === secondary.key) ||
      (dimB === primary.key && dimA === secondary.key);
    const isPrimaryHit = dimA === primary.key || dimB === primary.key;
    const bonus = isExactTopPair ? 7 : isPrimaryHit ? 3 : 0;
    const matchPercent = Math.round(Math.min(98, Math.max(68, baseMatch + bonus)));

    return {
      ...item,
      matchPercent,
    };
  })
    .sort((a, b) => b.matchPercent - a.matchPercent)
    .slice(0, 3);

  return {
    stageCompleted,
    answeredCount,
    dimensions,
    sortedDimensions,
    primary,
    secondary,
    tertiary,
    blindSpot,
    secondBlindSpot,
    archetype,
    hybridTitle,
    topSideHustles: matchedHustles,
  };
}

export function generateOrderCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `BDUT${digits}`;
}

export function buildVietQRDemoPayload(orderCode: string): string {
  // Standard VietQR-inspired EMVCo string for realistic scannable QR density
  return `00020101021238570010A000000727012700069704220113038899190000208QRIBFTTA53037045405190005802VN62120808${orderCode}6304A1B2`;
}
