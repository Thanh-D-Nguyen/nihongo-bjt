import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createElement, type AnchorHTMLAttributes, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({
    children,
    ...props
  }: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }) =>
    createElement("a", props, children),
}));

import PrivacyPolicyPage from "./[locale]/privacy/page";
import TermsPage from "./[locale]/terms/page";

const repoRoot = path.resolve(__dirname, "../../..");

function readRepoFile(rel: string, message: string): string {
  const abs = path.join(repoRoot, rel);
  expect(existsSync(abs), message).toBe(true);
  return readFileSync(abs, "utf8");
}

describe("Kiokoto store blockers (WEB-684)", () => {
  it("app-ads.txt lists the Kiokoto AdMob seller and keeps Pixel March", () => {
    const text = readRepoFile(
      "apps/web/public/app-ads.txt",
      "app-ads.txt must exist",
    );
    const activeLines = text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"));
    expect(
      activeLines,
      "app-ads.txt must list the Kiokoto AdMob seller pub-3369705605881794 as an active record",
    ).toContain("google.com, pub-3369705605881794, DIRECT, f08c47fec0942fa0");
    expect(
      activeLines,
      "app-ads.txt must keep the Pixel March seller line as an active record",
    ).toContain("google.com, pub-1186350298493783, DIRECT, f08c47fec0942fa0");
  });

  it("serves an AASA for the FlashcardApp deck-share routes", async () => {
    let route: { GET: () => Response } | undefined;
    try {
      route = await import("./.well-known/apple-app-site-association/route");
    } catch {
      route = undefined;
    }
    expect(
      route,
      "AASA route must exist at /.well-known/apple-app-site-association",
    ).toBeDefined();
    const response = route!.GET();
    expect(response.status, "AASA must return HTTP 200").toBe(200);
    expect(
      response.headers.get("content-type"),
      "AASA must be served as JSON",
    ).toContain("application/json");
    const body = (await response.json()) as {
      applinks: {
        details: Array<{
          appIDs: string[];
          components: Array<Record<string, string>>;
        }>;
      };
    };
    const detail = body.applinks.details[0];
    expect(
      detail?.appIDs,
      "AASA must name team+bundle VFGNZ488T7.com.ds.FlashcardApp",
    ).toEqual(["VFGNZ488T7.com.ds.FlashcardApp"]);
    const paths = (detail?.components ?? []).map((c) => c["/"]);
    for (const locale of ["vi", "ja", "en"]) {
      expect(paths, `AASA must cover /${locale}/decks/shared/*`).toContain(
        `/${locale}/decks/shared/*`,
      );
    }
  });

  it("privacy policy covers AdMob, UMP, retention and operator in all locales", async () => {
    const retention: Record<string, string> = {
      vi: "lưu giữ",
      en: "retain",
      ja: "保持",
    };
    const substantive: Record<string, string[]> = {
      vi: ["địa chỉ IP", "Tùy chọn quyền riêng tư quảng cáo", "không cá nhân hóa"],
      en: ["IP addresses", "Ad privacy choices", "Non-personalized"],
      ja: ["IPアドレス", "広告のプライバシー設定", "パーソナライズされていない"],
    };
    for (const locale of ["vi", "en", "ja"] as const) {
      const page = await PrivacyPolicyPage({
        params: Promise.resolve({ locale }),
      });
      const html = renderToStaticMarkup(page);
      expect(html, `privacy ${locale} must mention AdMob`).toContain("AdMob");
      expect(html, `privacy ${locale} must mention UMP consent`).toContain(
        "UMP",
      );
      expect(html, `privacy ${locale} must name the operator`).toContain(
        "Nguyen Thanh",
      );
      expect(
        html,
        `privacy ${locale} must name the operator contact`,
      ).toContain("globalaccess.vn@gmail.com");
      expect(
        html,
        `privacy ${locale} must link Google privacy policy`,
      ).toContain("policies.google.com/privacy");
      expect(
        html,
        `privacy ${locale} must describe data retention`,
      ).toContain(retention[locale]);
      for (const phrase of substantive[locale] ?? []) {
        expect(
          html,
          `privacy ${locale} must substantively disclose "${phrase}"`,
        ).toContain(phrase);
      }
    }
  });

  it("terms cover subscription auto-renew, trial, cancellation and refunds", async () => {
    const required: Record<string, string[]> = {
      vi: ["tự động gia hạn", "dùng thử", "huỷ"],
      en: ["auto-renew", "free trial", "cancel"],
      ja: ["自動更新", "無料トライアル", "解約"],
    };
    for (const locale of ["vi", "en", "ja"] as const) {
      const page = await TermsPage({ params: Promise.resolve({ locale }) });
      const html = renderToStaticMarkup(page);
      expect(
        html,
        `terms ${locale} must point refunds to Apple`,
      ).toContain("reportaproblem.apple.com");
      for (const phrase of required[locale] ?? []) {
        expect(html, `terms ${locale} must state "${phrase}"`).toContain(
          phrase,
        );
      }
    }
  });

  it("migration 006 fixes the 会議録 gloss in lexeme and lexeme_sense, guarded", () => {
    const rawSql = readRepoFile(
      "apps/api-go/internal/postgres/migrations/006_fix_kaigiroku_gloss.sql",
      "migration 006 must exist to fix the 会議録 gloss",
    );
    // Assertions must hold on executable SQL, not on explanatory comments.
    const sql = rawSql
      .split("\n")
      .filter((line) => !line.trimStart().startsWith("--"))
      .join("\n");
    expect(sql, "migration 006 must target 会議録").toContain("会議録");
    expect(sql, "migration 006 must set biên bản cuộc họp").toContain(
      "biên bản cuộc họp",
    );
    expect(sql, "migration 006 must guard on the wrong gloss").toContain(
      "vụ kiện",
    );
    expect(sql, "migration 006 must also fix lexeme_sense").toContain(
      "content.lexeme_sense",
    );
    expect(
      sql,
      "migration 006 must not delete learner exercise history",
    ).not.toMatch(/delete\s+from\s+exercise\./i);
  });
});
