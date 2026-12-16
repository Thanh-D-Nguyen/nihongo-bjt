"use client";

import { useEffect, useRef, useState } from "react";

import { useGoAuth } from "../../../../lib/go-auth-provider";
import { learnerApiFetchOptional } from "../../../../lib/learner-api";

export interface AdSlotLabels {
  advertisement: string;
  opensInNewTab: string;
  supportMessage: string;
  visitStore: string;
}

interface AdDecision {
  campaignId?: string;
  decisionKey: string;
  decisionToken?: string;
  eligible: boolean;
  payload?: {
    campaign?: {
      creativeType: string;
      destinationUrl?: string | null;
      id: string;
      name: string;
    };
    providerType?: string;
  };
}

export function isRenderableAdDecision(ad: AdDecision | null): ad is AdDecision {
  const campaign = ad?.payload?.campaign;
  return Boolean(
    ad?.eligible &&
    ad.decisionToken &&
    campaign &&
    campaign.creativeType !== "placeholder" &&
    !campaign.id.startsWith("placeholder:")
  );
}

function clientDevice(): "mobile" | "desktop" | "unknown" {
  if (typeof window === "undefined") return "unknown";
  return window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop";
}

export function AdSlot({
  className = "",
  labels,
  learningContext,
  locale,
  placementCode
}: {
  className?: string;
  labels: AdSlotLabels;
  learningContext?: {
    sessionKind?: "default" | "flashcard_review" | "bjt_timed" | "quiz_active";
  };
  locale: string;
  placementCode: string;
}) {
  const { userId = null } = useGoAuth();
  const sessionKind = learningContext?.sessionKind;
  const [ad, setAd] = useState<AdDecision | null>(null);
  const slotRef = useRef<HTMLElement>(null);
  const impressionSent = useRef(false);

  useEffect(() => {
    setAd(null);
    impressionSent.current = false;
    const controller = new AbortController();

    void learnerApiFetchOptional("/api/ads/decision", {
      body: JSON.stringify({
        ...(sessionKind ? { learningContext: { sessionKind } } : {}),
        locale,
        placementCode
      }),
      headers: { "content-type": "application/json" },
      method: "POST",
      signal: controller.signal
    })
      .then(async (response) => {
        if (response.ok) setAd((await response.json()) as AdDecision);
      })
      .catch(() => undefined);

    return () => controller.abort();
  }, [locale, placementCode, sessionKind, userId]);

  useEffect(() => {
    if (!isRenderableAdDecision(ad) || !slotRef.current) return;
    const slot = slotRef.current;

    const sendImpression = () => {
      if (impressionSent.current) return;
      impressionSent.current = true;
      void learnerApiFetchOptional("/api/ads/impression", {
        body: JSON.stringify({
          campaignId: ad.campaignId,
          clientContext: { device: clientDevice(), locale },
          decisionKey: ad.decisionKey,
          decisionToken: ad.decisionToken,
          kind: "impression",
          placementCode
        }),
        headers: { "content-type": "application/json" },
        method: "POST",
        keepalive: true
      }).catch(() => undefined);
    };

    if (typeof IntersectionObserver === "undefined") {
      sendImpression();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.5)) {
          sendImpression();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(slot);
    return () => observer.disconnect();
  }, [ad, locale, placementCode, userId]);

  if (!isRenderableAdDecision(ad)) return null;

  const campaign = ad.payload!.campaign!;
  // Styled as an outside ad, not as Kiokoto content: muted, dashed frame, labelled first (report #16, #146).
  const content = (
    <div className="rounded-2xl border border-dashed border-ink/15 bg-paper/60 p-3 sm:p-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
        {labels.advertisement}
      </p>
      <div className="mt-1.5 flex min-w-0 flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-snug text-ink/80">{campaign.name}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted">{labels.supportMessage}</p>
        </div>
        {campaign.destinationUrl ? (
          <span className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border border-ink/15 px-3 text-xs font-semibold text-muted">
            {labels.visitStore}
            <span aria-hidden>↗</span>
          </span>
        ) : null}
      </div>
    </div>
  );

  const onClick = () => {
    void learnerApiFetchOptional("/api/ads/click", {
      body: JSON.stringify({
        campaignId: ad.campaignId,
        clientContext: { device: clientDevice(), locale },
        decisionKey: ad.decisionKey,
        decisionToken: ad.decisionToken,
        placementCode
      }),
      headers: { "content-type": "application/json" },
      method: "POST",
      keepalive: true
    }).catch(() => undefined);
  };

  return (
    <aside aria-label={labels.advertisement} className={className} ref={slotRef}>
      {campaign.destinationUrl ? (
        <a
          aria-label={`${campaign.name}. ${labels.opensInNewTab}`}
          className="block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          href={campaign.destinationUrl}
          onClick={onClick}
          rel="noopener noreferrer sponsored"
          target="_blank"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </aside>
  );
}
