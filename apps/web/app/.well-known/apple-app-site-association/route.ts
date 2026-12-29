/**
 * Apple App Site Association for Kiokoto iOS (FlashcardApp).
 *
 * Universal Links open shared-deck pages in the app. The real web route is
 * /{locale}/decks/shared/{token} (see app/[locale]/decks/shared/[token] and
 * the share URL built in deck-detail-client.tsx), so only those paths are
 * claimed here.
 */
export const dynamic = "force-static";

export function GET() {
  return Response.json({
    applinks: {
      details: [
        {
          appIDs: ["VFGNZ488T7.com.ds.FlashcardApp"],
          components: [
            { "/": "/vi/decks/shared/*", comment: "Shared deck (Vietnamese)" },
            { "/": "/ja/decks/shared/*", comment: "Shared deck (Japanese)" },
            { "/": "/en/decks/shared/*", comment: "Shared deck (English)" },
          ],
        },
      ],
    },
  });
}
