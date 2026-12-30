import { createElement, type AnchorHTMLAttributes, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }) =>
    createElement("a", props, children)
}));

import en from "../../../messages/en.json";
import ja from "../../../messages/ja.json";
import viMessages from "../../../messages/vi.json";
import PrivacyPolicyPage from "./page";

const linkLabels = {
  en: { settings: en.privacyPolicyPage.settingsPrivacyLink, feedback: en.privacyPolicyPage.feedbackLink },
  ja: { settings: ja.privacyPolicyPage.settingsPrivacyLink, feedback: ja.privacyPolicyPage.feedbackLink },
  vi: { settings: viMessages.privacyPolicyPage.settingsPrivacyLink, feedback: viMessages.privacyPolicyPage.feedbackLink }
};

describe("Privacy policy links", () => {
  it("discloses optional iOS analytics before security in every locale", async () => {
    for (const [locale, date, ...disclosures] of [
      ["vi", "30/12/2026", "Chia sẻ dữ liệu sử dụng ẩn danh",
        "hoạt động trở lại", "gửi ngay", "xóa dữ liệu đang chờ", "không thể thu hồi"],
      ["en", "December 30, 2026", "Share anonymous usage data",
        "becomes active again", "immediately", "deletes pending data", "cannot recall"],
      ["ja", "2026年12月30日", "匿名の利用データを共有",
        "再びアクティブ", "すぐに送信", "送信待ちのデータは削除", "取り消せません"]
    ] as const) {
      const page = await PrivacyPolicyPage({ params: Promise.resolve({ locale }) });
      const html = renderToStaticMarkup(page);
      const sections = html.split("<section>");
      expect(sections, "missing iOS disclosure").toHaveLength(10);
      expect(sections[0]).toContain(date);
      for (const disclosure of [...disclosures, "IP"]) {
        expect(sections[3], locale).toContain(disclosure);
      }
    }
  });

  it("directs data rights readers to privacy settings", async () => {
    for (const locale of ["vi", "en", "ja"] as const) {
      const page = await PrivacyPolicyPage({ params: Promise.resolve({ locale }) });
      const html = renderToStaticMarkup(page);

      expect(html).toContain(`href="/${locale}/settings/privacy"`);
      expect(html).toContain(linkLabels[locale].settings);
    }
  });

  it("links support contact to the localized feedback page", async () => {
    for (const locale of ["vi", "en", "ja"] as const) {
      const page = await PrivacyPolicyPage({ params: Promise.resolve({ locale }) });
      const html = renderToStaticMarkup(page);

      expect(html).toContain(`href="/${locale}/feedback"`);
      expect(html).toContain(linkLabels[locale].feedback);
    }
  });
});
