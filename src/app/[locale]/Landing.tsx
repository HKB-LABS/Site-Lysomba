import Image from "next/image";
import { dictionaries, otherLocale, type Locale } from "@/lib/i18n";
import {
  PLAY_URL,
  APPSTORE_URL,
  HKB_URL,
  HKB_PRIVACY_URL,
  SITE_URL,
} from "@/lib/site";
import LangSwitcher from "./LangSwitcher";
import screenRayons from "../../../assets/screen-rayons.png";
import screenListes from "../../../assets/screen-listes.png";
import appIcon from "../../../uploads/lysomba_icon_master.png";

const CONTACT_EMAIL = "hkb.labs.contact@gmail.com";

function StoreButton({
  label,
  url,
  hint,
  size = "md",
}: {
  label: string;
  url: string;
  hint: string;
  size?: "md" | "lg";
}) {
  const pad =
    size === "lg" ? "px-[30px] py-4 text-[16px]" : "px-6 py-[15px] text-[15px]";
  const cls = `inline-flex items-center justify-center gap-[10px] rounded-full bg-indigo font-sans font-semibold text-white shadow-cta whitespace-nowrap transition-colors hover:bg-indigo-dark ${pad}`;
  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener" className={cls}>
        {label}
      </a>
    );
  }
  return (
    <span
      className={`${cls} cursor-default opacity-90`}
      role="link"
      aria-disabled="true"
      title={hint}
    >
      {label}
    </span>
  );
}

function GooglePlayButton({
  label,
  size,
}: {
  label: string;
  size?: "md" | "lg";
}) {
  return (
    <StoreButton
      label={label}
      url={PLAY_URL}
      hint="Lien disponible à la sortie sur Google Play"
      size={size}
    />
  );
}

function IosButton({ label, size }: { label: string; size?: "md" | "lg" }) {
  return (
    <StoreButton
      label={label}
      url={APPSTORE_URL}
      hint="Lien disponible à la sortie sur l'App Store"
      size={size}
    />
  );
}

const TILE_BG = [
  "bg-[linear-gradient(160deg,#f2fbdb,#e3f4b4)]",
  "bg-[linear-gradient(160deg,#fdecec,#f8d3d3)]",
  "bg-[linear-gradient(160deg,#eef0fe,#d9ddfb)]",
  "bg-[linear-gradient(160deg,#fdf1dc,#f8dfb4)]",
  "bg-[linear-gradient(160deg,#f3ebdd,#e7d7bb)]",
];

function BrandName({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-semibold text-ink ${className}`}>
      Ly<span className="text-indigo">somba</span>
    </span>
  );
}

function FeatureIcon({ kind }: { kind: string }) {
  const wrap =
    kind === "euro" || kind === "lang" ? "bg-lime-50" : "bg-indigo-50";
  return (
    <div
      className={`mb-[22px] flex h-[46px] w-[46px] items-center justify-center rounded-[14px] ${wrap}`}
    >
      {kind === "check" && (
        <span className="block h-[9px] w-4 -translate-y-[2px] translate-x-[1px] rotate-[-45deg] border-b-[3.5px] border-l-[3.5px] border-indigo" />
      )}
      {kind === "euro" && (
        <span className="font-display text-[20px] font-semibold text-lime-text">
          €
        </span>
      )}
      {kind === "bars" && (
        <span className="flex flex-col items-center gap-[3px]">
          <span className="block h-[3px] w-[18px] rounded-[2px] bg-indigo" />
          <span className="block h-[3px] w-[18px] rounded-[2px] bg-indigo" />
          <span className="block h-[3px] w-[11px] rounded-[2px] bg-indigo-bar" />
        </span>
      )}
      {kind === "lang" && (
        <span className="font-display text-[13px] font-semibold text-lime-text">
          FR&nbsp;/&nbsp;EN
        </span>
      )}
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-[14px] block text-[12.5px] font-bold uppercase tracking-[0.14em] text-indigo">
      {children}
    </span>
  );
}

export default function Landing({ locale }: { locale: Locale }) {
  const d = dictionaries[locale];
  const alt = otherLocale(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Lysomba",
    operatingSystem: "Android",
    applicationCategory: "LifestyleApplication",
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    publisher: { "@type": "Organization", name: "HKB Labs", url: HKB_URL },
    inLanguage: ["fr", "en"],
    url: `${SITE_URL}/${locale}`,
  };

  const navLink =
    "hidden rounded-full px-[14px] py-[9px] text-[15px] font-medium text-ink-700 transition-colors hover:bg-soft md:inline-block";

  return (
    <div className="w-full overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-line bg-[rgba(251,250,247,0.86)] backdrop-blur-[14px]">
        <div className="mx-auto flex min-h-[76px] max-w-[1180px] items-center gap-2 px-4 py-2 sm:gap-[14px] sm:px-7">
          <a href={`/${locale}`} className="flex items-center gap-[11px]">
            <Image
              src={appIcon}
              alt="Lysomba"
              width={80}
              height={80}
              className="block h-12 w-12 rounded-[14px] sm:h-20 sm:w-20 sm:rounded-[22px]"
              priority
            />
            <BrandName className="text-[21px] tracking-[-0.01em] sm:text-[30px]" />
          </a>
          <nav className="ml-auto flex items-center gap-1">
            <a href="#features" className={navLink}>
              {d.nav.features}
            </a>
            <a href="#how" className={navLink}>
              {d.nav.how}
            </a>
            <a href="#faq" className={navLink}>
              {d.nav.faq}
            </a>
            <div className="mx-1 sm:mx-[10px]">
              <LangSwitcher current={locale} />
            </div>
            <a
              href="#download"
              className="inline-flex items-center rounded-full bg-indigo px-4 py-[11px] text-[14px] font-semibold text-white shadow-pill sm:px-[22px] sm:py-[12px] sm:text-[15px] transition-colors hover:bg-indigo-dark"
            >
              {d.nav.download}
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[radial-gradient(700px_520px_at_78%_40%,rgba(75,87,216,0.12),transparent_70%),radial-gradient(520px_380px_at_4%_100%,rgba(181,230,25,0.14),transparent_70%)] pb-[150px] pt-[84px]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-center gap-10 px-7">
          <div className="min-w-0">
            <Image
              src={appIcon}
              alt="Lysomba"
              width={120}
              height={120}
              priority
              className="mb-7 block h-24 w-24 rounded-[26px] shadow-[0_20px_40px_-18px_rgba(23,26,46,0.4)] sm:h-[120px] sm:w-[120px] sm:rounded-[30px]"
            />
            <div className="mb-[26px] inline-flex items-center gap-[9px] rounded-full border border-line bg-white py-2 pl-[13px] pr-4 shadow-card">
              <span className="block h-2 w-2 rounded-full bg-lime-dot" />
              <span className="text-[13.5px] font-semibold text-ink-700">
                {d.hero.badgePrefix}
                <a
                  href={HKB_URL}
                  target="_blank"
                  rel="noopener"
                  className="font-bold text-indigo hover:text-indigo-dark"
                >
                  {d.hero.badgeBrand}
                </a>
                {d.hero.badgeSuffix}
              </span>
            </div>
            <h1 className="m-0 mb-6 text-[clamp(46px,6.2vw,76px)] leading-[1.02] tracking-[-0.03em]">
              {d.hero.titleLine1}
              <br />
              {d.hero.titleLine2Pre}
              <em className="accent">
                {d.hero.titleAccent}
                {d.hero.titleLine2Post}
              </em>
            </h1>
            <p className="max-w-[500px] text-[20px] leading-[1.6] text-ink-700">
              {d.hero.subtitle}
            </p>
          </div>
          <div className="relative flex justify-center">
            <div className="animate-floaty absolute left-[6%] top-[90px] z-[3] rounded-2xl border border-line bg-white px-[18px] py-[14px] shadow-float">
              <div className="mb-[3px] text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
                {d.hero.floatingLabel}
              </div>
              <div className="font-display text-[28px] font-semibold text-indigo">
                {d.hero.floatingValue}
              </div>
            </div>
            <Image
              src={screenRayons}
              alt={d.hero.screenAlt}
              placeholder="blur"
              priority
              sizes="(max-width: 480px) 78vw, 330px"
              className="relative z-[2] block w-[min(330px,78vw)] rounded-[36px] shadow-shot-lg"
            />
          </div>
        </div>
      </section>

      {/* Carte de téléchargement chevauchante */}
      <div className="mx-auto max-w-[1180px] px-7">
        <div
          id="download"
          className="relative z-[5] mx-auto -mt-[76px] flex max-w-[1080px] flex-wrap items-center gap-[18px] rounded-3xl border border-line bg-white px-[22px] py-5 shadow-float"
        >
          <div className="min-w-[260px] flex-1 pl-[6px]">
            <small className="block text-[11.5px] font-bold uppercase tracking-[0.1em] text-muted">
              {d.downloadCard.label}
            </small>
            <span className="font-display text-[22px] font-medium">
              {d.downloadCard.title}
            </span>
          </div>
          <GooglePlayButton label={d.hero.ctaPrimary} size="lg" />
          <IosButton label={d.hero.ctaSecondary} size="lg" />
        </div>
      </div>

      {/* Stats */}
      <section className="pb-2 pt-[84px]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-5 px-7 text-center md:grid-cols-4">
          {d.stats.map((stat) => (
            <div key={stat.label}>
              <strong className="mb-[10px] block font-display text-[46px] font-semibold leading-none tracking-[-0.02em] text-indigo">
                {stat.value}
              </strong>
              <span className="text-[14.5px] font-medium text-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="mx-auto max-w-[1180px] px-7 pb-[88px] pt-[88px]"
      >
        <div className="mb-12 max-w-[640px]">
          <Eyebrow>{d.features.eyebrow}</Eyebrow>
          <h2 className="text-[clamp(32px,4.2vw,46px)] leading-[1.08] tracking-[-0.025em]">
            {d.features.title}
          </h2>
          <p className="mt-[14px] max-w-[560px] text-[18px] leading-[1.6] text-ink-700">
            {d.features.lead}
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[22px]">
          {d.features.cards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-line/80 bg-white p-[30px] shadow-card transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-[3px] hover:border-indigo/40 hover:shadow-float"
            >
              <FeatureIcon kind={card.icon} />
              <h3 className="mb-[10px] text-[22px]">{card.title}</h3>
              <p className="text-[15.5px] leading-[1.6] text-ink-700">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Rayons */}
      <section className="mx-auto max-w-[1180px] px-7 pb-6">
        <div className="mb-12">
          <Eyebrow>{d.aisles.eyebrow}</Eyebrow>
          <h2 className="text-[clamp(32px,4.2vw,46px)] leading-[1.08] tracking-[-0.025em]">
            {d.aisles.title}
          </h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-4">
          {d.aisles.items.map((item, i) => (
            <div
              key={item.name}
              className={`relative flex min-h-[190px] flex-col justify-end overflow-hidden rounded-2xl border border-line/80 p-5 transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-float ${TILE_BG[i % TILE_BG.length]}`}
            >
              <span className="absolute left-5 top-[18px] font-display text-[15px] italic text-ink/45">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-1 text-[22px] leading-[1.1]">{item.name}</h3>
              <small className="text-[13px] font-medium text-muted">
                {item.sub}
              </small>
              <span
                aria-hidden
                className="absolute bottom-[14px] right-[14px] flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-[15px] shadow-card"
              >
                →
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Stores */}
      <section className="mx-auto max-w-[1180px] px-7 pb-6 pt-6">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-end gap-10 overflow-hidden rounded-[32px] border border-indigo/10 bg-indigo-100 pl-6 pr-6 pt-12 md:pl-14 md:pr-7 md:pt-16">
          <div className="min-w-0 pb-12 md:pb-[70px]">
            <Eyebrow>{d.stores.eyebrow}</Eyebrow>
            <h2 className="text-[clamp(30px,4.2vw,46px)] leading-[1.08] tracking-[-0.025em]">
              {d.stores.title}
            </h2>
            <p className="mb-7 mt-[18px] text-[18px] leading-[1.6] text-ink-700">
              {d.stores.lead}
            </p>
            <div className="flex flex-wrap gap-[10px]">
              {d.stores.chips.map((chip) => (
                <span
                  key={chip.label}
                  className={`rounded-full border px-4 py-[9px] text-[14px] font-semibold ${
                    chip.active
                      ? "border-indigo bg-indigo text-white"
                      : "border-line bg-white text-ink-700"
                  }`}
                >
                  {chip.label}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-end justify-center">
            <Image
              src={screenListes}
              alt={d.stores.screenAlt}
              placeholder="blur"
              sizes="(max-width: 480px) 78vw, 306px"
              className="block h-[400px] w-[min(306px,78vw)] translate-y-[6px] rounded-t-[34px] object-cover object-top shadow-shot"
            />
          </div>
        </div>
      </section>

      {/* Steps */}
      <section id="how" className="mx-auto max-w-[1180px] px-7 pb-24 pt-[72px]">
        <div className="mb-12 text-center">
          <h2 className="text-[clamp(32px,4.2vw,46px)] leading-[1.08] tracking-[-0.025em]">
            {d.steps.title}
          </h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[26px]">
          {d.steps.items.map((step) => (
            <div key={step.num} className="border-t-[1.5px] border-ink pt-6">
              <div className="mb-[10px] font-display text-[30px] italic text-indigo">
                {step.num}
              </div>
              <h3 className="mb-2 text-[24px]">{step.title}</h3>
              <p className="text-[15.5px] leading-[1.6] text-ink-700">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-y border-line bg-white">
        <div className="mx-auto max-w-[860px] px-7 py-[88px]">
          <h2 className="mb-[34px] text-[clamp(32px,4.2vw,46px)] leading-[1.08] tracking-[-0.025em]">
            {d.faq.title}
          </h2>
          <div>
            {d.faq.items.map((item, i) => (
              <div
                key={item.q}
                className={`py-6 ${
                  i < d.faq.items.length - 1 ? "border-b border-line" : ""
                }`}
              >
                <h3 className="mb-[6px] font-sans text-[18px] font-bold tracking-normal">
                  {item.q}
                </h3>
                <p className="text-[16px] leading-[1.6] text-ink-700">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[radial-gradient(640px_360px_at_50%_0%,rgba(75,87,216,0.1),transparent_70%)]">
        <div className="mx-auto max-w-[900px] px-7 py-[100px] text-center">
          <Image
            src={appIcon}
            alt="Lysomba"
            width={78}
            height={78}
            className="mx-auto mb-[26px] rounded-[20px] shadow-[0_20px_40px_-16px_rgba(23,26,46,0.4)]"
          />
          <h2 className="mb-4 text-[clamp(36px,5.2vw,56px)] leading-[1.06] tracking-[-0.025em]">
            {d.downloadCta.titleLine1}
            <br />
            <em className="accent">{d.downloadCta.titleAccent}</em>
          </h2>
          <p className="mx-auto mb-[34px] max-w-[520px] text-[19px] leading-[1.6] text-ink-700">
            {d.downloadCta.lead}
          </p>
          <div className="flex flex-wrap justify-center gap-[14px]">
            <GooglePlayButton label={d.downloadCta.ctaPrimary} size="lg" />
            <IosButton label={d.downloadCta.ctaSecondary} size="lg" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line bg-white text-muted">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-[30px] gap-y-[18px] px-7 py-9">
          <div className="flex items-center gap-3">
            <Image
              src={appIcon}
              alt=""
              width={30}
              height={30}
              className="block rounded-[9px]"
            />
            <BrandName className="text-[20px]" />
          </div>
          <span className="text-[14px]">
            {d.footer.madePrefix}
            <a
              href={HKB_URL}
              target="_blank"
              rel="noopener"
              className="font-bold text-indigo hover:text-indigo-dark"
            >
              {d.footer.madeBrand}
            </a>
            {d.footer.madeSuffix}
          </span>
          <div className="ml-auto flex flex-wrap gap-x-6 gap-y-[14px] text-[14px]">
            <a
              href={HKB_PRIVACY_URL}
              target="_blank"
              rel="noopener"
              className="font-semibold text-ink-700 hover:text-indigo"
            >
              {d.footer.privacy}
            </a>
            <a
              href={`/${locale}/legal`}
              className="font-semibold text-ink-700 hover:text-indigo"
            >
              {d.footer.legal}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-ink-700 hover:text-indigo"
            >
              {d.footer.contact}
            </a>
          </div>
          <a href={`/${alt}`} hrefLang={alt} className="sr-only">
            {alt === "fr" ? "Version française" : "English version"}
          </a>
        </div>
      </footer>
    </div>
  );
}
