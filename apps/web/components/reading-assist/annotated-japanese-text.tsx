"use client";

import { ReadingAssistPopoverPanel } from "@nihongo-bjt/ui";
import { useCallback, useEffect, useId, useRef, useState, type MouseEvent } from "react";

import type { ReadingAssistDisplayMode } from "@nihongo-bjt/shared";
import { learnerApiFetch } from "../../lib/learner-api";

export type { ReadingAssistDisplayMode } from "@nihongo-bjt/shared";

export type AnalyzedReadingToken = {
  basicForm: string;
  end: number;
  index: number;
  lexemeId: string | null;
  meaningHidden?: boolean;
  partOfSpeech: string;
  reading: string;
  shortMeaningVi: string | null;
  start: number;
  surface: string;
};

type Labels = {
  addCardAction: string;
  addCardError: string;
  addCardNoDeck: string;
  addCardSuccess: string;
  bottomSheetClose: string;
  captureDeckTitle?: string;
  errorHttp: string;
  errorNetwork: string;
  errorTimeout: string;
  furiganaLabel: string;
  lexemeLine: string;
  loadingText: string;
  meaningLabel: string;
  posLabel: string;
  retryAction: string;
  serviceUnavailable: string;
};

type Props = {
  /** API path only, e.g. `/api/reading-assist/analyze` (Bearer added when Keycloak is enabled). */
  analyzePath: string;
  analyticsPath: string;
  anonymousId?: string;
  displayMode: ReadingAssistDisplayMode;
  /** When set, meanings are hidden server-side (timed BJT). */
  examTimed?: boolean;
  /** Authoritative backend session binding for quiz-timed meaning visibility. */
  quizSessionId?: string;
  labels: Labels;
  onAnalyzed?: (payload: { textHash: string; tokens: AnalyzedReadingToken[] }) => void;
  sessionId?: string;
  text: string;
  userId: string;
};

type AnalyzePayload = {
  normalized: string;
  textHash: string;
  tokens: AnalyzedReadingToken[];
};

const ANALYZE_TIMEOUT_MS = 5000;
const inFlightAnalyzeRequests = new Map<string, Promise<AnalyzePayload>>();

function showFuriganaInPlace(mode: ReadingAssistDisplayMode) {
  return mode === "beginner" || mode === "full_furigana";
}

export function AnnotatedJapaneseText({
  analyzePath,
  analyticsPath,
  anonymousId,
  displayMode,
  examTimed = false,
  quizSessionId,
  labels,
  onAnalyzed,
  sessionId,
  text,
  userId
}: Props) {
  const [tokens, setTokens] = useState<AnalyzedReadingToken[]>([]);
  const [normalized, setNormalized] = useState<string>("");
  const [textHash, setTextHash] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState<AnalyzedReadingToken | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const savedTokens = useRef(new Set<string>());
  const pendingSave = useRef(false);
  const [deckId, setDeckId] = useState<string | null>(null);
  const [deckLoadFailed, setDeckLoadFailed] = useState(false);
  const [flashcardMessage, setFlashcardMessage] = useState<{ key: string; text: string } | null>(null);
  const sheetId = useId();
  const deckRequest = useRef(0);
  const [deckLoading, setDeckLoading] = useState(true);
  const sheetPanelRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);
  const ruby = showFuriganaInPlace(displayMode);
  const interactive = displayMode !== "off";

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return;
    }
    const mq = window.matchMedia("(pointer: coarse)");
    const apply = () => setIsCoarsePointer(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const loadDeck = useCallback(async () => {
    if (!interactive) {
      return;
    }
    const request = ++deckRequest.current;
    setDeckLoading(true);
    try {
      const response = await learnerApiFetch(
        `/api/flashcards/decks?userId=${encodeURIComponent(userId)}&limit=80`,
        {
          method: "GET"
        }
      );
      if (request !== deckRequest.current) return;
      if (!response.ok) {
        setDeckId(null);
        setDeckLoadFailed(true);
        return;
      }
      const decks = (await response.json()) as Array<{ id: string; ownerUserId: string | null; status: string; visibility: string }>;
      if (request !== deckRequest.current) return;
      setDeckId(decks.find(deck => deck.ownerUserId === userId && deck.status === "active" && deck.visibility === "private")?.id ?? null);
      setDeckLoadFailed(false);
    } catch {
      if (request !== deckRequest.current) return;
      setDeckId(null);
      setDeckLoadFailed(true);
    } finally {
      if (request === deckRequest.current) setDeckLoading(false);
    }
  }, [interactive, userId]);

  useEffect(() => {
    if (!interactive) {
      return;
    }
    setDeckId(null);
    void loadDeck();
    return () => { deckRequest.current += 1; };
  }, [interactive, loadDeck]);

  const runAnalyze = useCallback(async () => {
    if (!interactive) {
      setTokens([]);
      setNormalized(text);
      setTextHash("");
      setError(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const body: Record<string, unknown> = { text, userId };
      if (quizSessionId) {
        body.quizSessionId = quizSessionId;
      }
      if (examTimed) {
        body.examContext = { answerSubmitted: false, kind: "bjt_quiz", mode: "timed" };
      }

      const requestKey = JSON.stringify({ examTimed, quizSessionId: quizSessionId ?? "", text, userId });
      let request = inFlightAnalyzeRequests.get(requestKey);
      if (!request) {
        request = (async () => {
          const controller = new AbortController();
          const timeoutId = window.setTimeout(() => controller.abort(), ANALYZE_TIMEOUT_MS);
          try {
            const r = await learnerApiFetch(analyzePath, {
              body: JSON.stringify(body),
              headers: { "content-type": "application/json" },
              method: "POST",
              signal: controller.signal
            });
            if (!r.ok) {
              throw new Error("analyze_http_error");
            }
            return (await r.json()) as AnalyzePayload;
          } finally {
            window.clearTimeout(timeoutId);
          }
        })();
        inFlightAnalyzeRequests.set(requestKey, request);
      }
      const j = await request.finally(() => {
        inFlightAnalyzeRequests.delete(requestKey);
      });

      setTokens(j.tokens);
      setTextHash(j.textHash);
      setNormalized(j.normalized);
      onAnalyzed?.({ textHash: j.textHash, tokens: j.tokens });
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      if (message === "analyze_http_error") {
        setError(labels.errorHttp);
      } else if (err instanceof DOMException && err.name === "AbortError") {
        setError(labels.errorTimeout);
      } else {
        setError(labels.errorNetwork);
      }
    } finally {
      setLoading(false);
    }
  }, [analyzePath, examTimed, interactive, labels.errorHttp, labels.errorNetwork, labels.errorTimeout, onAnalyzed, quizSessionId, text, userId]);

  useEffect(() => {
    if (!interactive) {
      setTokens([]);
      setNormalized(text);
      setTextHash("");
      setError(null);
      setLoading(false);
      return;
    }
    void runAnalyze();
  }, [interactive, runAnalyze, text]);

  const closeDetails = useCallback((restoreFocus = true) => {
    setActive(null);
    setHoverIndex(null);
    const trigger = restoreFocusRef.current;
    restoreFocusRef.current = null;
    if (restoreFocus) trigger?.focus();
  }, []);

  useEffect(() => {
    closeDetails(false);
    savedTokens.current.clear();
  }, [closeDetails, text, quizSessionId, displayMode, userId]);

  const tokenKey = (token: AnalyzedReadingToken) => JSON.stringify([token.surface, token.reading]);

  const addTokenToFlashcard = useCallback(async (token: AnalyzedReadingToken) => {
    const key = tokenKey(token);
    if (deckLoading || pendingSave.current || savedTokens.current.has(key) || !token.lexemeId) return;
    if (!deckId && (deckLoadFailed || !labels.captureDeckTitle)) {
      setFlashcardMessage({ key, text: deckLoadFailed ? labels.serviceUnavailable : labels.addCardNoDeck });
      return;
    }
    const deckGeneration = deckRequest.current;
    pendingSave.current = true;
    setSaving(true);
    setFlashcardMessage(null);
    try {
      const hidden = examTimed || token.meaningHidden;
      const card = {
        backText: (hidden ? null : token.shortMeaningVi) || token.basicForm || token.surface,
        frontText: token.surface,
        reading: token.reading
      };
      // Creating a first deck and its initial card is one server transaction.
      const response = await learnerApiFetch(
        deckId ? "/api/flashcards/cards/from-content" : "/api/flashcards/decks",
        {
          body: JSON.stringify(deckId
            ? { ...card, deckId, sourceId: token.lexemeId, sourceType: "lexeme" }
            : { titleVi: labels.captureDeckTitle, visibility: "private", cards: [card] }),
          headers: { "content-type": "application/json" },
          method: "POST"
        }
      );
      if (deckGeneration !== deckRequest.current) return;
      if (!response.ok) {
        setFlashcardMessage({ key, text: labels.addCardError });
        return;
      }
      if (!deckId) {
        const deck = (await response.json()) as { id: string };
        if (deckGeneration !== deckRequest.current) return;
        setDeckId(deck.id);
      }
      savedTokens.current.add(key);
      setFlashcardMessage({ key, text: labels.addCardSuccess });
      if (textHash) {
        void learnerApiFetch(analyticsPath, {
          body: JSON.stringify({
            eventName: "reading_assist_add_card",
            sessionId,
            textHash,
            tokenIndex: token.index,
            userId
          }),
          headers: { "content-type": "application/json" },
          method: "POST"
        }).catch(() => undefined);
      }
    } catch {
      if (deckGeneration === deckRequest.current) setFlashcardMessage({ key, text: labels.addCardError });
    } finally {
      pendingSave.current = false;
      setSaving(false);
    }
  }, [analyticsPath, deckId, deckLoadFailed, deckLoading, examTimed, labels.addCardError, labels.addCardNoDeck, labels.addCardSuccess, labels.captureDeckTitle, labels.serviceUnavailable, sessionId, textHash, userId]);

  useEffect(() => {
    if (!active) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !sheetPanelRef.current?.contains(event.target) &&
        !restoreFocusRef.current?.contains(event.target)) closeDetails(isCoarsePointer);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        event.preventDefault();
        closeDetails();
        return;
      }
      if (event.key !== "Tab" || !isCoarsePointer) return;
      const focusable = sheetPanelRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    closeButtonRef.current?.focus();
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [active, closeDetails, isCoarsePointer]);

  const trackOpen = (t: AnalyzedReadingToken) => {
    if (!textHash || !interactive) {
      return;
    }
    void learnerApiFetch(analyticsPath, {
      body: JSON.stringify({
        anonymousId,
        eventName: "reading_assist_token_open",
        sessionId,
        textHash,
        tokenIndex: t.index,
        userId
      }),
      headers: { "content-type": "application/json" },
      method: "POST"
    });
  };

  if (error) {
    return (
      <div className="annotated-ja--error" role="status" aria-live="polite">
        <div className="jp-text mb-3 text-sm leading-relaxed whitespace-pre-wrap" lang="ja">{text}</div>
        <div className="flex items-center gap-2 text-xs text-muted">
          <span>{error}</span>
          <button
            className="rounded-lg border border-ink/15 bg-surface px-2 py-1 text-xs font-medium text-ink"
            onClick={() => void runAnalyze()}
            type="button"
          >
            {labels.retryAction}
          </button>
        </div>
      </div>
    );
  }

  if (loading && tokens.length === 0) {
    return (
      <div className="annotated-ja--loading" role="status" aria-live="polite" aria-busy="true">
        <p className="jp-text text-sm leading-relaxed whitespace-pre-wrap" lang="ja">{text}</p>
        <p className="mt-2 text-xs text-muted">{labels.loadingText}</p>
      </div>
    );
  }

  if (displayMode === "off") {
    if (loading) {
      return (
        <div className="annotated-ja--loading" role="status" aria-live="polite" aria-busy="true">
          <p className="text-sm text-muted" lang="ja">
            {labels.loadingText}
          </p>
        </div>
      );
    }
    return (
      <p className="jp-text" lang="ja">
        {normalized || text}
      </p>
    );
  }

  if (tokens.length === 0) {
    return (
      <p className="jp-text" lang="ja">
        {text}
      </p>
    );
  }

  const details = (token: AnalyzedReadingToken) => (
    <>
      {token.reading ? (
        <span className="annotated-ja__tip-line"><strong>{labels.furiganaLabel}</strong> {token.reading}</span>
      ) : null}
      {!examTimed && !token.meaningHidden && token.shortMeaningVi ? (
        <span className="annotated-ja__tip-line"><strong>{labels.meaningLabel}</strong> {token.shortMeaningVi}</span>
      ) : null}
      {token.lexemeId ? <span className="annotated-ja__tip-line muted">{labels.lexemeLine}</span> : null}
      <span className="annotated-ja__tip-line muted">{labels.posLabel} {token.partOfSpeech}</span>
    </>
  );
  const renderPanel = (token: AnalyzedReadingToken) => {
    const saved = savedTokens.current.has(tokenKey(token));
    return (
      <div ref={sheetPanelRef}>
        <div className="annotated-ja__sheet-header gap-2">
          <span className="jp-text-lg" id={sheetId + "-title"}>{token.surface}</span>
          <button className="secondary-button" onClick={() => closeDetails()} ref={closeButtonRef} type="button">
            {labels.bottomSheetClose}
          </button>
        </div>
        {details(token)}
        {token.lexemeId ? (
          <button
            className="mt-2 rounded-lg border border-ink/15 bg-surface px-3 py-2 text-sm font-medium text-ink disabled:opacity-60"
            disabled={deckLoading || saving || saved}
            onClick={() => void addTokenToFlashcard(token)}
            type="button"
          >
            {saved ? labels.addCardSuccess : labels.addCardAction}
          </button>
        ) : null}
        {flashcardMessage?.key === tokenKey(token) ? <p className="mt-2 text-sm text-muted" role="status">{flashcardMessage.text}</p> : null}
      </div>
    );
  };

  return (
    <div className="annotated-ja" lang="ja">
      {deckLoadFailed ? (
        <div className="mb-2 rounded-lg border border-sakura/30 bg-sakura/10 px-3 py-2 text-xs text-sakura" role="status">
          <p>{labels.serviceUnavailable}</p>
          <button
            className="mt-2 rounded-lg border border-sakura/40 bg-surface px-2 py-1 text-xs font-medium text-sakura"
            onClick={() => void loadDeck()}
            type="button"
          >
            {labels.retryAction}
          </button>
        </div>
      ) : null}
      <div className="jp-text" style={loading ? { opacity: 0.6 } : undefined}>
        {tokens.map((token) => {
          const expanded = active?.index === token.index;
          const openDetails = (event: MouseEvent<HTMLButtonElement>) => {
            if (expanded) {
              closeDetails();
              return;
            }
            restoreFocusRef.current = event.currentTarget;
            setActive(token);
            setHoverIndex(null);
            setFlashcardMessage(null);
            trackOpen(token);
          };
          return (
            <span
              key={`t-${token.start}-${token.end}`}
              className="annotated-ja__token-wrap"
              onMouseLeave={() => setHoverIndex(previous => previous === token.index ? null : previous)}
            >
              <button
                aria-controls={expanded ? sheetId : undefined}
                aria-expanded={expanded}
                aria-haspopup="dialog"
                className="annotated-ja__token"
                onClick={openDetails}
                onMouseEnter={() => {
                  if (!isCoarsePointer && !active) setHoverIndex(token.index);
                }}
                type="button"
              >
                {ruby && token.reading ? <ruby>{token.surface}<rt>{token.reading}</rt></ruby> : token.surface}
              </button>
              {!isCoarsePointer && expanded ? (
                <ReadingAssistPopoverPanel
                  aria-labelledby={sheetId + "-title"}
                  className="absolute left-0 top-full z-20 mt-1 min-w-[12rem] max-w-[280px]"
                  id={sheetId}
                  role="dialog"
                >
                  {renderPanel(token)}
                </ReadingAssistPopoverPanel>
              ) : null}
              {!isCoarsePointer && !active && hoverIndex === token.index ? (
                <ReadingAssistPopoverPanel
                  className="pointer-events-none absolute left-0 top-full z-20 mt-1 min-w-[12rem] max-w-[280px]"
                  role="tooltip"
                >
                  {details(token)}
                </ReadingAssistPopoverPanel>
              ) : null}
            </span>
          );
        })}
      </div>

      {isCoarsePointer && active ? (
        <div className="annotated-ja__sheet" role="presentation">
          <div
            aria-labelledby={sheetId + "-title"}
            aria-modal="true"
            className="annotated-ja__sheet-panel"
            id={sheetId}
            role="dialog"
          >
            {renderPanel(active)}
          </div>
        </div>
      ) : null}
    </div>
  );
}
