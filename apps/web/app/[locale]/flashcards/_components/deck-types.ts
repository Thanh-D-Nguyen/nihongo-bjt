/** Deck row from GET /api/flashcards/decks (Prisma JSON). */
export interface DeckApiRow {
  id: string;
  ownerUserId: string | null;
  titleVi: string;
  titleJa: string | null;
  descriptionVi: string | null;
  descriptionJa: string | null;
  visibility: string;
  status: string;
  createdAt?: string;
  updatedAt?: string;
  _count?: { cards: number };
  /** This learner's cards in the deck that are due now (report #70). */
  dueCount?: number;
  /** This learner's cards in the deck reviewed at an interval of 21 days or more. */
  masteredCount?: number;
}
