/** Shared types for homepage section components */
import type { DailyRadarLabels } from "@/src/features/daily-radar/types";
import type { OnboardingFlowLabels } from "./onboarding-flow";

export type NewsType = "easy" | "normal" | "business" | "livedoor";

export interface HomepageLabels {
  heroGreeting: string;
  /** When user is logged in and display name is known: `{name}`, `{timeOfDay}` */
  heroGreetingNamed: string;
  morningGreeting: string;
  afternoonGreeting: string;
  eveningGreeting: string;
  todayPlan: {
    dateLabel: string;
    title: string;
    meta: string;
    guestEyebrow: string;
    guestTitle: string;
    guestSub: string;
    guestPrimaryCta: string;
    guestRegisterCta: string;
    guestLoginCta: string;
    guestStep1Title: string;
    guestStep1Sub: string;
    guestStep2Title: string;
    guestStep2Sub: string;
    guestStep3Title: string;
    guestStep3Sub: string;
    primaryEyebrow: string;
    primaryTitle: string;
    primarySub: string;
    primaryCta: string;
    primaryDueEyebrow: string;
    primaryDueTitle: string;
    primaryDueSub: string;
    primaryDueCta: string;
    primaryQuizCta: string;
    secondaryLevelsCta: string;
    reviewTitle: string;
    reviewEmptyTitle: string;
    reviewSub: string;
    reviewSubWithCount: string;
    remediationTitle: string;
    remediationSub: string;
    mistakeReviewTitle: string;
    mistakeReviewSub: string;
    scenariosTitle: string;
    scenariosSub: string;
    dailyPhraseLabel: string;
    dailyPhraseMeaning: string;
    /** When each daily greeting is used, keyed by the Japanese greeting (report #51). */
    dailyPhraseMeanings?: Record<string, string>;
    snapshotLabel: string;
    readinessLabel: string;
    readinessUnavailable: string;
    /** Shown when nothing was answered in the 7-day window (report #50). */
    readinessNoRecent?: string;
    analyticsUnavailable: string;
    estimatedBadge: string;
    streakLabel: string;
    streakUnit: string;
    statStreak: string;
    statReviewsDue: string;
    statSessions: string;
    weakAreasTitle: string;
    weakAreasSubtitle: string;
    readinessTitle: string;
    readinessSubtitle: string;
    readinessCta: string;
    emptyTitle: string;
    emptyCta: string;
    errorTitle: string;
    errorCta: string;
    offlineTitle: string;
  };
  readingStripTitle: string;
  readingStripSub: string;
  cockpitEyebrow: string;
  cockpitPrimaryDue: string;
  cockpitPrimaryCalm: string;
  cockpitCtaReviewNow: string;
  cockpitCtaQuizPrimary: string;
  cockpitSecondaryToQuiz: string;
  cockpitSecondaryToFlashcards: string;
  quickActionsSectionLabel: string;
  quickFlashcards: string;
  quickBjt: string;
  quickBattle: string;
  quickSearch: string;
  quickFlashcardsSub: string;
  quickBjtSub: string;
  quickBattleSub: string;
  quickSearchSub: string;
  newsContentUnavailable?: string;
  newsCardsUnavailable?: string;
  newsLatestPublished?: string;
  newsStale?: string;
  newsTitle: string;
  newsSubtitle: string;
  newsReadMore: string;
  newsCreateFlashcard: string;
  newsDeckCreateCancel: string;
  newsDeckCreateDescription: string;
  newsDeckCreateSubmit: string;
  newsDeckCreateTitle: string;
  newsDeckNameAutoHint: string;
  newsDeckNameLabel: string;
  newsDeckNamePlaceholder: string;
  newsEasy: string;
  newsEmpty: string;
  newsError: string;
  newsNormal: string;
  newsBusiness?: string;
  newsLivedoor?: string;
  newsViewAll: string;
  newsTimeAgo: string;
  newsMinutesAgo: string;
  newsHoursAgo: string;
  newsDaysAgo: string;
  newsLoadMore?: string;
  newsRead?: string;
  dailyRadar: DailyRadarLabels;
  progressTitle: string;
  progressSubtitle: string;
  progressStreak: string;
  /** Label under streak stat card (value uses progressStreak with {n}). */
  progressStreakLabel: string;
  progressReviews: string;
  progressAccuracy: string;
  progressSessions: string;
  progressSignIn: string;
  progressSignInSub: string;
  progressSignInCta: string;
  rewardsSignIn: string;
  rewardsSignInSub: string;
  rewardsSignInCta: string;
  sidebarSignIn: string;
  sidebarSignInSub: string;
  lifeTitle: string;
  lifeSubtitle: string;
  recommendTitle: string;
  recommendSubtitle: string;
  recommendViewAll: string;
  recommendSectionCount: string;
  recommendDeckCardCount: string;
  recommendEmpty: string;
  recommendPrimary: string;
  recommendReasonBjt: string;
  recommendReasonDeck: string;
  recommendReasonLevel: string;
  recommendStart: string;
  sectionViewAll: string;
  sectionLoadingHint: string;
  pageHeading?: string;
  newsFlashcardCreated: string;
  newsFlashcardExists: string;
  newsFlashcardError: string;
  cockpitTertiaryToStandup: string;
  quickStandup: string;
  quickStandupSub: string;
  quickReviewInbox: string;
  quickReviewInboxSub: string;
  careerRpgTitle: string;
  careerRpgRank: string;
  careerRpgCta: string;
  bjtLevels: {
    sectionTitle: string;
    viewAll: string;
    vocab: string;
    kanji: string;
    grammar: string;
    error: string;
  };
  tabs: {
    today: string;
    progress: string;
    rewards: string;
    focus: string;
    todaySub: string;
    progressSub: string;
    rewardsSub: string;
    focusSub: string;
  };
  onboardingFlow: OnboardingFlowLabels;
}

export interface NhkArticle {
  id: string;
  title: string;
  titleWithRuby?: string | null;
  publishedAt: string;
  imageUrl: string | null;
  difficulty: string | null;
  url: string;
  sourceType?: NewsType;
  sourceLabel?: string;
  canGenerateCards?: boolean;
  hasBody?: boolean;
}

export interface LearnerAnalytics {
  insight: string;
  /** Totals for the requested window (the homepage asks for 7 days). */
  rangeTotals?: {
    bjtAccuracyPct: number;
    completedBjtSessions: number;
    reviewCount: number;
  };
  totals: {
    bjtAccuracyPct: number;
    completedBjtSessions: number;
    completedSessions?: number;
    completedExerciseSessions?: number;
    exerciseAccuracyPct?: number;
    reviewCount: number;
    streakDays: number;
  };
}
