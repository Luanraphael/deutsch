import Image from "next/image";
import type { ReactNode } from "react";
import BonusDates from "./BonusDates";
import EinblickCarousel from "./EinblickCarousel";
import {
  BookOpen,
  Check,
  ChevronsDown,
  Clock,
  Gift,
  ListChecks,
  MessagesSquare,
  Minus,
  Plus,
  Printer,
  ShieldCheck,
  Target,
} from "lucide-react";

const IMG = "/mesaposta";
const CHECKOUT_URL = "https://pay.hotmart.com/P108931264C?checkoutMode=10";
const display = "font-display";

/* ------------------------------------------------------------------ */
/* Conteúdo                                                            */
/* ------------------------------------------------------------------ */

const KIT = "1.000 fertige Deutsch-Unterrichtsentwürfe";

/** Páginas reais de um plano de aula, na ordem 1 a 5 (carrossel "Ein Blick ins Material"). */
const EINBLICK = [1, 2, 3, 4, 5].map((n) => ({
  src: `${IMG}/einblick-${n}.webp`,
  alt: `Beispielseite ${n} eines Unterrichtsentwurfs`,
  w: 1055,
  h: 1491,
}));

const HERO_BULLETS = [
  "Lebenslanger Zugang",
  "Sofortige Zustellung per E-Mail",
  "7 Tage Geld-zurück-Garantie",
];

// Recapitulação depois dos bônus: tudo o que o lead recebe.
const RECAP_ITEMS = [
  "1.000 Unterrichtsentwürfe für Deutsch als PDF, von der ersten bis zur letzten Minute durchgeplant",
  "Vollständiger Kopfbereich mit Thema, Klassenstufe (von der Vorschule bis zum Abitur) und Lernziel",
  "Liste der benötigten Materialien für jede Stunde, null Improvisation",
  "Zeitplan Minute für Minute (45 Minuten): Aufwärmen, Vorstellung des Themas, angeleitete Übung, Abschluss und Festigung",
  "Leitfaden mit Hinweisen für die Lehrkraft: Schritt-für-Schritt-Anleitungen, Impulsfragen und Korrektur häufiger Fehler",
  "Druckfertige Arbeitsblätter für Ihre Schülerinnen und Schüler",
  "Bonus 01: 100 Fünf-Minuten-Spiele zum Aufwärmen und Auflockern",
  "Bonus 02: Rechtschreib-Profi mit 100 Übungsblättern zu das/dass, Kommasetzung sowie Groß- und Kleinschreibung",
  "Bonus 03: Punkte- & Belohnungssystem (Level-up für Ihre Klasse)",
  "Bonus 04: Klassenarbeiten mit Erwartungshorizont, fertig zum Ausdrucken",
];
const INCLUDES_BOTTOM = [
  "Druckfertige Vorlagen für den direkten Einsatz im Unterricht",
  "Fertige Materialien als PDF und in digitaler Form",
  "Sofortiger Zugang, sicherer Download und unbegrenzte Nutzung",
];

const TRUST_BADGES = [
  { label: "7 Tage Geld-zurück-Garantie", icon: null },
  { label: "Sofortiger Zugang", icon: "icone-acesso.png" },
  { label: "Persönlicher Support", icon: "icone-suporte.png" },
  { label: "Zufriedenheitsgarantie", icon: "icone-satisfacao.png" },
  { label: "100 % sicherer Kauf", icon: "icone-compra-segura.png" },
];

// O que vem dentro de cada plano de aula (seções que aparecem nas páginas do mockup).
const LESSON_PARTS = [
  {
    icon: Target,
    title: "Vollständiger Kopfbereich (Thema, Klassenstufe und Lernziel)",
    text: "Welches Thema unterrichtet wird, für welche Klassenstufe (von der Vorschule bis zum Abitur) und was die Schülerinnen und Schüler am Ende der Stunde können werden.",
  },
  {
    icon: ListChecks,
    title: "Liste der benötigten Materialien",
    text: "Was Sie bereitlegen, bevor Sie das Klassenzimmer betreten (Tafel, ausgedruckte Arbeitsblätter, Karten zum Ausschneiden oder Beamer). Null Improvisation.",
  },
  {
    icon: Clock,
    title: "Zeitplan Minute für Minute (45 Minuten)",
    text: "Exakte Zeiteinteilung: Aufwärmen (5 Min.) → Vorstellung des Themas (10 Min.) → Angeleitete Übung / Selbst aktiv werden (20 Min.) → Abschluss und Festigung (10 Min.).",
  },
  {
    icon: MessagesSquare,
    title: "Leitfaden mit Hinweisen für die Lehrkraft",
    text: "Schriftliche Schritt-für-Schritt-Anleitungen, wie Sie jede Phase durchführen, Impulsfragen, um die Klasse einzubinden, und wie Sie häufige Fehler korrigieren.",
  },
  {
    icon: Printer,
    title: "Druckfertige Arbeitsblätter",
    text: "Das Material für die Schülerinnen und Schüler, bereits gestaltet und bereit zum Austeilen in der Übungsphase.",
  },
];

const BONUSES = [
  {
    title: "100 Fünf-Minuten-Spiele zum Aufwärmen und Auflockern",
    img: "bonus-01-spiele.webp",
    w: 700,
    h: 1070,
    text: "Kurze, lustige Aktivitäten, mit denen Ihre Stunde voller Energie startet: Das Eis bricht, und die ganze Klasse ist sofort bei der Sache.",
    price: "Statt 19,90 €",
  },
  {
    title: "Rechtschreib-Profi: 100 Übungsblätter",
    img: "bonus-02-rechtschreibung.webp",
    w: 700,
    h: 988,
    text: "100 druckfertige Übungsblätter zu den häufigsten Fehlerquellen: das/dass, Kommasetzung sowie Groß- und Kleinschreibung. Ideal für Übungsphasen, Hausaufgaben und die gezielte Vorbereitung auf Klassenarbeiten.",
    price: "Statt 24,90 €",
  },
  {
    title: "Punkte- & Belohnungssystem: Level-up für Ihre Klasse",
    img: "bonus-03-punkte.webp",
    w: 700,
    h: 982,
    text: "Punkte, Level und Belohnungen, die Ihren Deutschunterricht in ein Spiel verwandeln und die Motivation der ganzen Klasse hochhalten.",
    price: "Statt 24,90 €",
  },
  {
    title: "Klassenarbeiten mit Erwartungshorizont",
    img: "bonus-04-klassenarbeiten.webp",
    w: 700,
    h: 966,
    text: "Fertige Klassenarbeiten zu Textverständnis, Analyse sowie Sprache und Form, jeweils mit Erwartungshorizont und Punkteverteilung. Ausdrucken, schreiben lassen und in der Hälfte der Zeit korrigieren.",
    price: "Statt 29,90 €",
  },
];

const FEATURES = [
  {
    img: "icone-imprime.jpg",
    title: "Einfach ausdrucken",
    text: "Laden Sie die Unterrichtsentwürfe und Materialien herunter und drucken Sie sie zu Hause, in der Schule oder wo Sie möchten. In hoher Qualität und bereit für den Unterricht.",
  },
  {
    img: "icone-acceso-seguro.png",
    title: "Sicherer Sofortzugang",
    text: "Sobald Ihre Bestellung bearbeitet ist, erhalten Sie per E-Mail einen direkten Link zu allen Materialien und können sofort loslegen.",
  },
  {
    img: "icone-download.png",
    title: "Einfach speichern und ordnen",
    text: "Alle Materialien sind übersichtlich in Ordnern sortiert. Speichern Sie sie, wo Sie möchten, und greifen Sie jederzeit darauf zu.",
  },
];

const OFFER_ITEMS = [
  "1.000 Unterrichtsentwürfe für Deutsch als PDF, sofort einsetzbar",
  "In jedem Unterrichtsentwurf: Kopfbereich, Materialliste, Zeitplan Minute für Minute, Leitfaden für die Lehrkraft und druckfertige Arbeitsblätter",
  "Bonus 01: 100 Fünf-Minuten-Spiele zum Aufwärmen und Auflockern",
  "Bonus 02: Rechtschreib-Profi mit 100 Übungsblättern",
  "Bonus 03: Punkte- & Belohnungssystem (Level-up für Ihre Klasse)",
  "Bonus 04: Klassenarbeiten mit Erwartungshorizont",
  "Sofortiger Zugang, sicherer Download und unbegrenzte Nutzung",
  "Lebenslanger Zugang",
  "Sofortige Zustellung per E-Mail",
];
const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "Wie erhalte ich die Materialien?",
    a: (
      <>
        Nach der Zahlungsbestätigung <strong>erhalten Sie alle Materialien automatisch per E-Mail</strong>.
        <br />
        Sie müssen keinen Zahlungsbeleg schicken und nichts weiter tun: Unser System versendet alles{" "}
        <strong>sofort und sicher</strong>.
        <br />
        Bitte achten Sie beim Kauf darauf, Ihre E-Mail-Adresse korrekt einzugeben.
      </>
    ),
  },
  {
    q: "Sind die Materialien gedruckt oder digital?",
    a: (
      <>
        <strong>Die Materialien sind zu 100 % digital</strong>, lassen sich aber <strong>sofort ausdrucken</strong>, mit jedem
        Drucker, zu Hause, in der Schule oder im Copyshop.
        <br />
        Alle Dateien sind in hoher Qualität und in Ordnern sortiert, sodass Sie <strong>nur das drucken, was Sie
        brauchen</strong>.
      </>
    ),
  },
  {
    q: "Gibt es eine Geld-zurück-Garantie?",
    a: (
      <>
        Selbstverständlich! 💛
        <br />
        Sie haben eine <strong>7-tägige Geld-zurück-Garantie ohne Wenn und Aber</strong>.
        <br />
        Schauen Sie sich die Materialien in Ruhe an. Wenn sie aus irgendeinem Grund nicht Ihren Erwartungen
        entsprechen, erhalten Sie Ihr Geld vollständig zurück, ohne Aufwand und ohne Fragen.
        <br />
        Wir möchten, dass Sie mit gutem Gefühl kaufen.
      </>
    ),
  },
  {
    q: "Kann ich den Support kontaktieren, wenn ich Fragen habe?",
    a: (
      <>
        Natürlich!
        <br />
        Unser Team bietet <strong>persönlichen Support</strong>.
        <br />
        Wenn Sie Fragen haben oder Hilfe bei der Nutzung der Materialien brauchen, schreiben Sie uns einfach über die
        E-Mail-Adresse, über die Sie die Materialien erhalten haben. Wir antworten schnell und sorgfältig.
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/* Peças de clay                                                       */
/* ------------------------------------------------------------------ */

/** Seção amarela (amarelo da bandeira alemã): equivale às seções coloridas da página original. */
function YellowSlab({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`clay-red-slab relative w-full overflow-hidden py-14 text-ink-strong ${className}`}>
      <div className="relative z-10">{children}</div>
    </section>
  );
}

/** Seção clara: equivale às seções brancas da página original. */
function LightSection({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`relative w-full py-16 ${className}`}>
      {children}
    </section>
  );
}

function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[680px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

/** Destaque vermelho (bandeira) sobre o amarelo. */
function Mark({ children }: { children: ReactNode }) {
  return <span className="text-mark">{children}</span>;
}

function SoftMark({ children }: { children: ReactNode }) {
  return <span className="text-mark font-bold">{children}</span>;
}

function CheckOrb({ size = "md" }: { size?: "sm" | "md" }) {
  const dims = size === "sm" ? "h-6 w-6" : "h-7 w-7";
  return (
    <span
      className={`clay-orb inline-flex ${dims} shrink-0 items-center justify-center rounded-full bg-[#2d991c] text-white`}
    >
      <Check className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} strokeWidth={3.5} />
    </span>
  );
}

function CheckList({ items, onYellow = false, className = "" }: { items: string[]; onYellow?: boolean; className?: string }) {
  return (
    <ul className={`flex flex-col gap-3.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <CheckOrb />
          <span className={`pt-0.5 text-base font-medium leading-relaxed ${onYellow ? "text-ink-strong" : "text-ink"}`}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function CtaButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`clay-button ${display} inline-flex min-h-16 w-full items-center justify-center rounded-[20px] px-6 py-3 text-center text-base font-black tracking-wide sm:text-lg sm:w-auto ${className}`}
    >
      {children}
    </a>
  );
}

function IconOrb({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "white" }) {
  const toneClass =
    tone === "dark"
      ? "bg-gradient-to-br from-[#3a3a3a] to-[#111111] text-[#ffce00]"
      : "bg-gradient-to-br from-white to-[#fff3c4] text-[#1a1a1a]";
  return (
    <span className={`clay-orb inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full ${toneClass}`}>
      {children}
    </span>
  );
}

function SectionTitle({ children, onYellow = false, className = "" }: { children: ReactNode; onYellow?: boolean; className?: string }) {
  return (
    <h2
      className={`${display} text-center text-3xl font-black leading-[1.1] tracking-tight sm:text-4xl md:text-5xl ${
        onYellow ? "text-ink-strong" : "text-ink"
      } ${className}`}
    >
      {children}
    </h2>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function DeutschEntwuerfePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Luz ambiente do canvas */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-[10%] -top-[10%] h-[60vh] w-[60vh] rounded-full bg-[#ffce00]/15 blur-3xl" />
        <div className="absolute -right-[10%] top-[20%] h-[60vh] w-[60vh] rounded-full bg-[#ffce00]/10 blur-3xl" />
      </div>

      {/* Barra promocional fixa */}
      <div className="fixed inset-x-0 top-0 z-50">
        <div
          className={`${display} clay-topbar flex h-11 w-full items-center justify-center gap-1.5 px-4 text-center text-[15px] font-extrabold tracking-wide text-white`}
        >
          Dieses Angebot gilt nur
          <span className="animate-clay-blink rounded-full bg-[#ffce00] px-2.5 py-0.5 text-[#1a1a1a] underline underline-offset-2">
            HEUTE
          </span>
          !
        </div>
      </div>

      <main className="flex flex-col pt-11">
        {/* 1 · HERO */}
        <YellowSlab className="pt-8! sm:pt-12!">
          <Container className="flex flex-col items-center text-center">
            <h1 className={`${display} px-2 text-[30px] font-extrabold leading-[1.18] tracking-tight sm:text-5xl md:text-6xl`}>
              <Mark>1.000 Unterrichtsentwürfe für Deutsch:</Mark> Themen, Klassenstufen, Lernziele und{" "}
              <Mark>Schritt-für-Schritt-Anleitungen</Mark>, wie Sie jede Phase der Stunde leiten.
            </h1>

            <Image
              src={`${IMG}/mockup-1000-hauptbild.webp`}
              alt={KIT}
              width={1292}
              height={1070}
              priority
              className="mx-auto mt-7 w-full"
            />

            <p className="mt-7 text-lg font-medium leading-relaxed text-ink-strong/90 sm:text-xl">
              Komplette, sofort einsetzbare Deutschstunden:{" "}
              <SoftMark>Themen, Klassenstufen, Lernziele, benötigte Materialien, Schritt-für-Schritt-Anleitungen, Zeitplan und Aktivitäten</SoftMark>.
              Unterstützungsmaterial für Lehrkräfte, die Zeit sparen und dabei effizient bleiben möchten, mit klugen und gut
              durchdachten Unterrichtsstunden.
            </p>

            <CheckList items={HERO_BULLETS} onYellow className="mt-8 w-full text-left" />

            <CtaButton href="#oferta" className="mt-10">
              JA, ICH WILL DIE 1.000 UNTERRICHTSENTWÜRFE
            </CtaButton>
          </Container>
        </YellowSlab>

        {/* 2 · Cada plano de aula inclui */}
        <LightSection>
          <Container>
            <h2 className={`${display} text-center text-3xl font-black leading-[1.1] tracking-tight text-ink sm:text-4xl md:text-5xl`}>
              <span className="text-love-500">Jeder Unterrichtsentwurf</span> enthält:
            </h2>

            <div className="mt-10 flex flex-col gap-6">
              {LESSON_PARTS.map(({ icon: Icon, title, text }) => (
                <article key={title} className="clay-card flex items-start gap-4 rounded-[28px] p-5 sm:p-7">
                  <IconOrb>
                    <Icon className="h-7 w-7" strokeWidth={2.5} />
                  </IconOrb>
                  <div>
                    <h3 className={`${display} text-xl font-extrabold leading-tight text-ink`}>{title}</h3>
                    <p className="mt-2 text-base font-medium leading-relaxed text-muted">{text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <CtaButton href="#oferta">JA, ICH WILL DIE 1.000 UNTERRICHTSENTWÜRFE</CtaButton>
            </div>
          </Container>
        </LightSection>

        {/* 3 · Selos de confiança */}
        <LightSection className="pt-0">
          <Container className="grid grid-cols-1 gap-5">
            {TRUST_BADGES.map((badge) => (
              <div key={badge.label} className="clay-card flex flex-col items-center gap-3 rounded-[32px] px-6 py-6 text-center">
                {badge.icon ? (
                  <Image src={`${IMG}/${badge.icon}`} alt="" width={512} height={512} className="h-[84px] w-[84px]" />
                ) : (
                  <span className="clay-orb inline-flex h-[84px] w-[84px] items-center justify-center rounded-full bg-[#2d991c] text-white">
                    <Check className="h-11 w-11" strokeWidth={3.5} />
                  </span>
                )}
                <span className={`${display} text-2xl font-extrabold text-ink`}>{badge.label}</span>
              </div>
            ))}
          </Container>
        </LightSection>

        {/* 4 · Veja por dentro + Datas + Bônus */}
        <YellowSlab id="conteudo">
          {/* 4a · Veja por dentro do material */}
          <Container>
            <SectionTitle onYellow>
              <Mark>Ein Blick</Mark> ins Material
            </SectionTitle>
          </Container>

          <div className="mx-auto mt-10 w-full max-w-[1100px] px-2 sm:px-6">
            <EinblickCarousel slides={EINBLICK} />
          </div>

          <Container className="mt-10">
            <div className="clay-red-card relative flex flex-col items-center gap-5 rounded-[36px] px-6 py-9 text-center">
              <IconOrb>
                <BookOpen className="h-8 w-8" strokeWidth={2.5} />
              </IconOrb>
              <p className={`${display} text-xl font-extrabold leading-snug text-ink-strong sm:text-2xl`}>
                <Mark>Mehr als 1.000 fertige Deutsch-Unterrichtsentwürfe</Mark>, von der Vorschule bis zum Abitur, klar nach{" "}
                <Mark>Klassenstufen und Lernniveaus</Mark> geordnet, damit Sie schnell die passende Stunde für Ihre Klasse
                finden.
              </p>
            </div>
          </Container>

          {/* 5 · Datas */}
          <Container className="mt-16">
            <div className="clay-red-card flex flex-col items-center gap-6 rounded-[48px] px-6 py-10 text-center">
              <h2 className={`${display} text-3xl font-black leading-[1.15] tracking-tight text-ink-strong sm:text-4xl md:text-5xl`}>
                Wenn Sie am{" "}
                <Mark>
                  <BonusDates />
                </Mark>{" "}
                kaufen, erhalten Sie außerdem:
              </h2>
              <IconOrb>
                <ChevronsDown className="h-8 w-8" strokeWidth={3} />
              </IconOrb>
            </div>
          </Container>

          {/* 6 · Bônus */}
          <Container className="mt-16">
            <SectionTitle onYellow>
              <Mark>Exklusive Boni</Mark> für noch bessere Unterrichtsstunden
            </SectionTitle>
            <div className="mt-8 flex justify-center">
              <IconOrb>
                <Gift className="h-8 w-8" strokeWidth={2.5} />
              </IconOrb>
            </div>

            <div className="mt-10 flex flex-col gap-8">
              {BONUSES.map((b) => (
                <article key={b.title} className="clay-red-card flex flex-col gap-5 rounded-[32px] p-4 pb-8 text-center sm:p-8">
                  <Image src={`${IMG}/${b.img}`} alt={b.title} width={b.w} height={b.h} className="mx-auto w-full max-w-[70%]" />
                  <h3 className={`${display} px-2 text-2xl font-extrabold leading-tight text-ink-strong`}>{b.title}</h3>
                  <p className="px-2 text-left text-base font-medium leading-relaxed text-ink-strong/85">{b.text}</p>
                  <BonusPrice price={b.price} />
                </article>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <CtaButton href="#oferta">JA, ICH WILL DIE 1.000 UNTERRICHTSENTWÜRFE</CtaButton>
            </div>
          </Container>
        </YellowSlab>

        {/* 7 · Recapitulando */}
        <LightSection>
          <Container>
            <SectionTitle>
              Fassen wir zusammen, <span className="text-love-500">was Sie alles erhalten werden:</span>
            </SectionTitle>

            <CheckList items={RECAP_ITEMS} className="mt-10" />

            <Image
              src={`${IMG}/mockup-1000-hauptbild.webp`}
              alt={`Materialien: ${KIT}`}
              width={1292}
              height={1070}
              className="mt-8 w-full"
            />

            <CheckList items={INCLUDES_BOTTOM} className="mt-10" />
          </Container>
        </LightSection>

        {/* 8 · Recursos práticos */}
        <YellowSlab>
          <Container>
            <SectionTitle onYellow>
              Sparen Sie Zeit, ohne an Effizienz zu verlieren, mit <Mark>klugen und gut durchdachten Unterrichtsentwürfen!</Mark>
            </SectionTitle>
            <div className="mt-8 flex justify-center">
              <IconOrb>
                <ChevronsDown className="h-8 w-8" strokeWidth={3} />
              </IconOrb>
            </div>

            <div className="mx-auto mt-12 flex max-w-[480px] flex-col gap-8">
              {FEATURES.map((f) => (
                <div key={f.title} className="clay-red-card flex flex-col items-center gap-4 rounded-[32px] p-8 text-center">
                  <span className="clay-orb inline-flex h-36 w-36 items-center justify-center rounded-full bg-white ring-4 ring-[#1a1a1a]">
                    <Image
                      src={`${IMG}/${f.img}`}
                      alt=""
                      width={512}
                      height={512}
                      className="h-24 w-24 object-contain mix-blend-multiply"
                    />
                  </span>
                  <h3 className={`${display} text-2xl font-extrabold leading-tight text-ink-strong`}>{f.title}</h3>
                  <p className="text-base font-medium leading-relaxed text-ink-strong/85">{f.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </YellowSlab>

        {/* 9 · Oferta */}
        <LightSection id="oferta" className="scroll-mt-20">
          <Container>
            <SectionTitle>Wir haben etwas Besonderes für Sie!</SectionTitle>
            <div className="mt-8 flex justify-center">
              <IconOrb>
                <ChevronsDown className="h-8 w-8" strokeWidth={3} />
              </IconOrb>
            </div>

            <div className="relative mt-14">
              {/* Selo "Mais vendido" sobre o card */}
              <div className="absolute -top-5 left-1/2 z-20 -translate-x-1/2">
                <span
                  className={`${display} clay-orb inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-br from-[#3a3a3a] to-[#111111] px-5 py-2.5 text-sm font-black tracking-wide text-[#ffce00]`}
                >
                  🌟 BESTSELLER
                </span>
              </div>

              <div className="clay-red-slab relative overflow-hidden rounded-[48px] px-5 pb-10 pt-14 text-ink-strong sm:px-10">
                <div className="relative z-10 flex flex-col items-center text-center">
                  <h3 className={`${display} text-3xl font-black leading-[1.15] tracking-tight sm:text-4xl`}>
                    {KIT}
                    <br />
                    <Mark>Premium-Paket</Mark>
                  </h3>

                  <Image
                    src={`${IMG}/mockup-1000-hauptbild.webp`}
                    alt={KIT}
                    width={1292}
                    height={1070}
                    className="mt-8 w-full"
                  />

                  <div className="mt-8 w-full text-left">
                    <ul className="flex flex-col gap-3">
                      {OFFER_ITEMS.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckOrb size="sm" />
                          <span className="pt-0.5 text-[15px] font-bold leading-snug text-ink-strong">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className={`${display} mt-10 text-xl font-extrabold text-ink-strong/60 line-through decoration-2`}>
                    Statt 127,00 €
                  </p>
                  <p className={`${display} mt-1 text-2xl font-black tracking-wide`}>Nur heute</p>
                  <p className={`${display} mt-1 text-8xl font-black leading-none tracking-tight`}>10 €</p>
                  <p className="mt-6 text-sm font-bold text-ink-strong/85">Einmalzahlung</p>

                  <CtaButton href={CHECKOUT_URL} className="mt-6 sm:min-w-[320px]">
                    JETZT KAUFEN
                  </CtaButton>
                  <p className="mt-3 text-xs font-bold uppercase tracking-widest text-ink-strong/80">100 % sichere Zahlung</p>
                </div>
              </div>
            </div>
          </Container>
        </LightSection>

        {/* 10 · Garantia */}
        <YellowSlab>
          <Container>
            <div className="clay-red-card flex flex-col items-center gap-6 rounded-[48px] px-6 py-10 text-center sm:px-10">
              <span className="clay-orb inline-flex h-[120px] w-[120px] items-center justify-center rounded-full bg-gradient-to-br from-[#3a3a3a] to-[#111111] text-[#ffce00]">
                <ShieldCheck className="h-16 w-16" strokeWidth={2.25} />
              </span>
              <h2 className={`${display} text-3xl font-black tracking-tight sm:text-4xl`}>7 Tage Geld-zurück-Garantie</h2>
              <p className="text-lg font-medium leading-relaxed text-ink-strong/90">
                Sie kaufen völlig ohne Risiko. Nach dem Kauf haben Sie 7 Tage Zeit, sich alle Materialien in Ruhe
                anzusehen: Wenn sie nicht Ihren Erwartungen entsprechen, erhalten Sie Ihr Geld vollständig zurück, ganz
                ohne Aufwand.
              </p>
              <CtaButton href={CHECKOUT_URL} className="sm:min-w-[320px]">
                JETZT KAUFEN
              </CtaButton>
            </div>
          </Container>
        </YellowSlab>

        {/* 11 · FAQ */}
        <LightSection>
          <Container>
            {/* FAQ */}
            <div className="text-center">
              <h2 className={`${display} text-theme-headline text-7xl font-black leading-none tracking-tight sm:text-8xl`}>FAQ</h2>
            </div>

            <div className="mt-10 flex flex-col gap-5">
              {FAQ.map((item, i) => (
                <details
                  key={item.q}
                  open={i === 0}
                  className="clay-faq clay-card group rounded-[24px] px-5 py-1 hover:-translate-y-1"
                >
                  <summary className="flex min-h-16 cursor-pointer items-center gap-4 py-3">
                    <span className="clay-orb inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#3a3a3a] to-[#111111] text-[#ffce00]">
                      <Plus className="faq-icon-closed h-5 w-5" strokeWidth={3} />
                      <Minus className="faq-icon-open h-5 w-5" strokeWidth={3} />
                    </span>
                    <span className={`${display} text-left text-lg font-extrabold leading-snug text-ink`}>{item.q}</span>
                  </summary>
                  <div className="pb-5 pl-14 pr-1 text-base font-medium leading-relaxed text-muted [&_strong]:font-bold [&_strong]:text-ink">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </Container>
        </LightSection>

        {/* 12 · Rodapé */}
        <footer className="pb-6 text-center text-[13px]">
          <div className="font-medium">
            <a href="#" className="mx-2.5 text-love-ink hover:underline">
              Datenschutzerklärung
            </a>
            <span className="text-muted">|</span>
            <a href="#" className="mx-2.5 text-love-ink hover:underline">
              Nutzungsbedingungen
            </a>
          </div>
          <p className="mt-4 text-muted">© 2026 Alle Rechte vorbehalten.</p>
        </footer>
      </main>
    </div>
  );
}

function BonusPrice({ price }: { price: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="clay-orb inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#3a3a3a] to-[#111111] text-[#ffce00]">
        <Gift className="h-6 w-6" strokeWidth={2.5} />
      </span>
      <span className={`${display} text-lg font-extrabold text-ink-strong/60 line-through decoration-2`}>{price}</span>
      <span
        className={`${display} clay-orb inline-flex items-center rounded-full bg-[#2d991c] px-5 py-1.5 text-base font-black tracking-widest text-white`}
      >
        GRATIS
      </span>
    </div>
  );
}
