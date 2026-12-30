import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import HelpPage from "./page";

const SUPPORT_EMAIL = "globalaccess.vn@gmail.com";

async function render(locale: string) {
  const page = await HelpPage({ params: Promise.resolve({ locale }) });
  return renderToStaticMarkup(page);
}

describe("help page support email (report #27)", () => {
  it("shows the support email as a mailto link on the Vietnamese page", async () => {
    const html = await render("vi");
    expect(html).toContain(`href="mailto:${SUPPORT_EMAIL}"`);
    expect(html).toContain("Hoặc gửi email cho chúng tôi");
    expect(html).toContain('href="/vi/feedback"');
  });

  it("labels the support email in English and Japanese", async () => {
    const en = await render("en");
    const ja = await render("ja");
    expect(en).toContain(`href="mailto:${SUPPORT_EMAIL}"`);
    expect(en).toContain("Or email us at");
    expect(ja).toContain(`href="mailto:${SUPPORT_EMAIL}"`);
    expect(ja).toContain("メールでのお問い合わせ");
  });
});
