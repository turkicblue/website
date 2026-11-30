import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ExperienceFrame } from "@/components/experience-frame";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { FaqList } from "@/components/sections";
import { sectionTitle, wrap } from "@/components/ui";
import { PALACE_PATH, PALACE_PLACES, PALACE_SCENE, PALACE_SOURCES } from "@/content/palace";
import { routing } from "@/i18n/routing";
import { BASE_PATH, pageMetadata } from "@/lib/site";
import { pageGraph, placesGraph } from "@/lib/structured-data";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/research/palace-of-bilga-qaghan">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Palace" });
  return pageMetadata(locale, PALACE_PATH, { title: t("metaTitle"), description: t("metaDescription") });
}

export default async function PalacePage({ params }: PageProps<"/[locale]/research/palace-of-bilga-qaghan">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations("Palace");
  const nav = await getTranslations("Nav");
  const about = t.raw("about") as string[];
  const how = t.raw("how") as string[];
  const facts = t.raw("facts") as { label: string; value: string }[];
  const faq = t.raw("faq") as { q: string; a: string }[];
  const scene = `${BASE_PATH}${PALACE_SCENE}`;
  const places = PALACE_PLACES.map((place) => ({
    ...place,
    name: t(`places.${place.id}.name`),
    tag: t(`places.${place.id}.tag`),
    kicker: t(`places.${place.id}.kicker`),
    text: t(`places.${place.id}.text`),
    alt: t(`places.${place.id}.photoAlt`),
    caption: t(`places.${place.id}.photoCap`),
    licence: place.photo.licence === "public domain" ? t("publicDomain") : place.photo.licence,
  }));

  return (
    <>
      <JsonLd
        data={pageGraph({
          locale,
          path: PALACE_PATH,
          type: "CollectionPage",
          name: t("title"),
          description: t("lede"),
          crumbs: [{ name: nav("home"), path: "" }, { name: t("title"), path: PALACE_PATH }],
          about: { "@type": "Country", name: "Mongolia", sameAs: "https://www.wikidata.org/wiki/Q711" },
          faq,
        })}
      />
      <JsonLd
        data={placesGraph({
          locale,
          path: PALACE_PATH,
          name: t("placesTitle"),
          places: places.map((p) => ({
            id: p.id,
            name: p.name,
            description: p.text,
            lat: p.lat,
            lon: p.lon,
            image: { file: p.photo.file, width: p.photo.width, height: p.photo.height, caption: p.caption, author: p.photo.author, licenceUrl: p.photo.licenceUrl, source: p.photo.source },
          })),
        })}
      />
      <PageHero title={t("title")} lede={t("lede")} label={t("label")} />

      <section className="bg-night pb-[clamp(48px,6vw,80px)] text-star" aria-label={t("frameTitle")}>
        <div className={wrap}>
          <ExperienceFrame
            src={scene}
            poster={`${scene}poster.jpg`}
            posterAlt={t("posterAlt")}
            title={t("frameTitle")}
            start={t("start")}
            note={t("startNote")}
            fullscreen={t("fullscreen")}
          />
        </div>
      </section>

      <section className="py-[clamp(64px,8vw,104px)]" aria-labelledby="about-title">
        <div className={`${wrap} grid grid-cols-1 items-start gap-[clamp(40px,6vw,96px)] lg:grid-cols-[1.4fr_1fr]`}>
          <div>
            <h2 id="about-title" className={sectionTitle} data-reveal>{t("aboutTitle")}</h2>
            <div className="mt-6 space-y-4">
              {about.map((p) => (
                <p key={p} className="max-w-[64ch] text-lg text-gray" data-reveal>{p}</p>
              ))}
            </div>
            <h3 className="mt-10 font-display text-[26px] font-normal" data-reveal>{t("howTitle")}</h3>
            <ul className="mt-4 grid gap-2.5 pl-0" data-reveal>
              {how.map((item) => (
                <li key={item} className="flex gap-3 text-gray">
                  <span className="mt-[11px] size-1.5 flex-none rounded-full bg-turquoise" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside aria-labelledby="facts-title" className="rounded-md border border-line bg-paper p-6" data-reveal>
            <h2 id="facts-title" className="mb-2 text-[13px] font-semibold text-gray">{t("factsTitle")}</h2>
            <dl className="m-0">
              {facts.map((f) => (
                <div key={f.label} className="border-b border-line py-3 last:border-b-0">
                  <dt className="text-[13px] text-gray">{f.label}</dt>
                  <dd className="mt-0.5 font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="bg-paper py-[clamp(64px,8vw,104px)]" aria-labelledby="places-title">
        <div className={wrap}>
          <h2 id="places-title" className={sectionTitle} data-reveal>{t("placesTitle")}</h2>
          <p className="mt-4 max-w-[62ch] text-lg text-gray" data-reveal>{t("placesLede")}</p>
          <ol className="mt-10 grid list-none gap-6 p-0 md:grid-cols-2">
            {places.map((p, i) => (
              <li key={p.id} id={p.id} className="scroll-mt-28">
                <article className="flex h-full flex-col overflow-hidden rounded-md border border-line bg-white" data-reveal>
                  <figure className="m-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${scene}img/${p.photo.file}`}
                      alt={p.alt}
                      width={p.photo.width}
                      height={p.photo.height}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover"
                      style={{ objectPosition: p.photo.position }}
                    />
                    <figcaption className="px-5 pt-2.5 text-[13px] text-gray">
                      {p.caption} · <a href={p.photo.source} rel="noopener" className="text-turquoise-ink">{t("photoBy")}: {p.photo.author}, {p.licence}</a>
                    </figcaption>
                  </figure>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-turquoise-ink">{String(i + 1).padStart(2, "0")} · {p.kicker}</p>
                    <h3 className="mt-1.5 font-display text-[28px] font-normal leading-tight">{p.name}</h3>
                    <p className="mt-1 text-[15px] text-gray">{p.tag}</p>
                    <p className="mt-3 text-gray">{p.text}</p>
                    <p className="mt-auto pt-4 text-[13px] tabular-nums text-gray">
                      {t("coordinates")}: <data value={`${p.lat},${p.lon}`}>{p.lat.toFixed(2)}° N, {p.lon.toFixed(2)}° E</data>
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-[clamp(64px,8vw,104px)]" aria-labelledby="faq-title">
        <div className={`${wrap} grid grid-cols-1 gap-[clamp(32px,5vw,80px)] lg:grid-cols-[1fr_2fr]`}>
          <h2 id="faq-title" className={sectionTitle} data-reveal>{t("faqTitle")}</h2>
          <FaqList items={faq} />
        </div>
      </section>

      <section className="bg-paper py-[clamp(48px,6vw,72px)]" aria-labelledby="sources-title">
        <div className={wrap}>
          <h2 id="sources-title" className="font-display text-[26px] font-normal" data-reveal>{t("sourcesTitle")}</h2>
          <p className="mt-3 max-w-[70ch] text-gray" data-reveal>{t("sources")}</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 pl-0 text-[15px]" data-reveal>
            {PALACE_SOURCES.map((s) => (
              <li key={s.url}><a href={s.url} rel="noopener" className="text-turquoise-ink">{s.name}</a></li>
            ))}
            <li><a href={`${scene}CREDITS.md`} className="text-turquoise-ink">{t("fullCredits")}</a></li>
          </ul>
        </div>
      </section>
    </>
  );
}
