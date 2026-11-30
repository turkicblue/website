import { PALACE_SCENE } from "@/content/palace";
import { type AppLocale, contentLocale, locales, translatedLocales } from "@/i18n/locales";
import { CONTACT_EMAIL, FOUNDING_YEAR, SITE_NAME, SITE_URL, absoluteUrl, withoutPlaceholders } from "./site";

// Schema.org data (JSON-LD) for search engines and answer engines. The organisation and the website
// are described once, in the layout; pages refer to them by @id.

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** A JSON-LD <script> payload, with `<` escaped so no text can close the tag. */
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

/** The foundation and its website. `description` and `localName` are in the page's language. */
export function siteGraph({ description, localName }: { description: string; localName: string }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NGO",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        alternateName: [...new Set([localName, "Turkic Blue Vakfı", "TurkicBlue"])].filter((name) => name !== SITE_NAME),
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
        description,
        foundingDate: FOUNDING_YEAR,
        email: CONTACT_EMAIL,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "general enquiries",
          email: CONTACT_EMAIL,
          availableLanguage: ["en", "tr"],
        },
        knowsLanguage: [...locales],
        knowsAbout: ["Turkic peoples", "Turkic languages", "History of the Turkic peoples", "Turkic culture", "Turkology", "Old Turkic script"],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: [...translatedLocales],
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

type Crumb = { name: string; path: string };

/** A page: what it is, where it sits in the site, and (optionally) what it is about. */
export function pageGraph({
  locale,
  path,
  name,
  description,
  type = "WebPage",
  crumbs = [],
  about,
  faq = [],
}: {
  locale: AppLocale;
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "CollectionPage" | "ContactPage";
  crumbs?: Crumb[];
  about?: Record<string, unknown>;
  faq?: { q: string; a: string }[];
}) {
  const lang = contentLocale(locale);
  const url = absoluteUrl(lang, path);
  const answered = faq.map((item) => ({ q: item.q, a: withoutPlaceholders(item.a) })).filter((item) => item.a);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: lang,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        about: about ?? { "@id": ORGANIZATION_ID },
        ...(crumbs.length > 1 && {
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, name: crumb.name, item: absoluteUrl(lang, crumb.path) })),
          },
        }),
      },
      ...(answered.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              url,
              inLanguage: lang,
              isPartOf: { "@id": `${url}#webpage` },
              mainEntity: answered.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
          ]
        : []),
    ],
  };
}

type PlaceInput = {
  id: string;
  name: string;
  description: string;
  lat: number;
  lon: number;
  image: { file: string; width: number; height: number; caption: string; author: string; licenceUrl: string; source: string };
};

/**
 * A list of places with their coordinates, photographs and photograph licences, for the page of
 * the interactive map. Places are Schema.org Place; photographs are ImageObject with a creator and
 * licence, which lets search engines show them as licensable pictures.
 */
export function placesGraph({ locale, path, name, places }: { locale: AppLocale; path: string; name: string; places: PlaceInput[] }) {
  const lang = contentLocale(locale);
  const url = absoluteUrl(lang, path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        "@id": `${url}#places`,
        name,
        url: `${url}#places`,
        inLanguage: lang,
        isPartOf: { "@id": `${url}#webpage` },
        numberOfItems: places.length,
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: places.map((place, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Place",
            "@id": `${url}#${place.id}`,
            name: place.name,
            description: place.description,
            url: `${url}#${place.id}`,
            geo: { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lon },
            containedInPlace: { "@type": "Country", name: "Mongolia" },
            image: {
              "@type": "ImageObject",
              contentUrl: `${SITE_URL}${PALACE_SCENE}img/${place.image.file}`,
              width: place.image.width,
              height: place.image.height,
              caption: place.image.caption,
              creator: { "@type": "Person", name: place.image.author },
              license: place.image.licenceUrl,
              acquireLicensePage: place.image.source,
              creditText: `${place.image.author}, Wikimedia Commons`,
            },
          },
        })),
      },
    ],
  };
}
