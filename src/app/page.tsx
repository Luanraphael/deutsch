import Image from "next/image";
import type { ReactNode } from "react";
import {
  BookOpen,
  Check,
  ChevronsDown,
  Clock,
  Gift,
  GraduationCap,
  Minus,
  PenLine,
  Plus,
  ShieldCheck,
  Target,
  TriangleAlert,
  Users,
} from "lucide-react";

const IMG = "/mesaposta";
// TODO: link de checkout da oferta alemã (ainda não enviado) — por enquanto os botões levam à seção da oferta.
const CHECKOUT_URL = "#oferta";
const display = "font-display";

/* ------------------------------------------------------------------ */
/* Conteúdo                                                            */
/* ------------------------------------------------------------------ */

const KIT = "150 fertige Deutsch-Unterrichtsentwürfe";
const HEADLINE = "150 fertige Deutsch-Unterrichtsentwürfe, noch heute herunterladen und direkt im Unterricht einsetzen!";

const HERO_BULLETS = [
  "Lebenslanger Zugang",
  "Sofortige Zustellung per E-Mail",
  "7 Tage Geld-zurück-Garantie",
];

const INCLUDES_TOP = [
  HEADLINE,
  "Klare Lernziele für jede Unterrichtsstunde",
  "Zeitplan für jede Unterrichtsphase",
  "Wortschatz und Redemittel zu jedem Thema",
  "Interaktive Aktivitäten mit Schritt-für-Schritt-Anleitung",
  "Grammatik-Fokus passend zum Thema jeder Stunde",
  "Bonus 01: 100 Fünf-Minuten-Spiele zum Aufwärmen und Auflockern",
  "Bonus 02: Der-Die-Das Flashcards – Artikel farbig lernen",
  "Bonus 03: Punkte- & Belohnungssystem – Level-up von A1 bis B1",
  "Bonus 04: Feste & Traditionen im deutschsprachigen Raum",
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
    title: "Lernziele",
    text: "Jeder Entwurf beginnt mit dem, was Ihre Lernenden am Ende der Stunde können sollen – klar und überprüfbar formuliert.",
  },
  {
    icon: Clock,
    title: "Zeitplan",
    text: "Sie sehen auf einen Blick, wie viele Minuten jede Phase dauert. So bleibt die Stunde von Anfang bis Ende im Takt.",
  },
  {
    icon: BookOpen,
    title: "Wortschatz & Redemittel",
    text: "Der Wortschatz und die wichtigsten Redemittel zum Thema sind bereits zusammengestellt – bereit zum Erklären.",
  },
  {
    icon: Users,
    title: "Aktivitäten",
    text: "Unterrichtsaktivitäten mit genauer Anleitung, damit Ihre Lernenden wirklich mitmachen und viel sprechen.",
  },
  {
    icon: PenLine,
    title: "Grammatik-Fokus",
    text: "Jede Stunde übt gezielt eine Grammatikstruktur, die zum Thema passt – kurz erklärt und sofort angewendet.",
  },
];

const BONUSES = [
  {
    title: "100 Fünf-Minuten-Spiele zum Aufwärmen und Auflockern",
    img: "bonus-01-spiele.webp",
    w: 700,
    h: 1070,
    text: "Kurze, lustige Aktivitäten, mit denen Ihre Stunde voller Energie startet: Das Eis bricht, und die ganze Klasse ist sofort bei der Sache.",
    price: "Statt $19.90",
  },
  {
    title: "Der-Die-Das Flashcards: Artikel farbig lernen",
    img: "bonus-02-artikel.webp",
    w: 700,
    h: 1019,
    text: "Farbige Karten für der, die und das – mit Bild und Pluralform. Zum Ausdrucken oder digital, damit sich Ihre Lernenden die Artikel endlich merken.",
    price: "Statt $24.90",
  },
  {
    title: "Punkte- & Belohnungssystem: Level-up von A1 bis B1",
    img: "bonus-03-punkte.webp",
    w: 700,
    h: 986,
    text: "Punkte, Level und Belohnungen, die Ihren Deutschunterricht in ein Spiel verwandeln und die Motivation der ganzen Gruppe hochhalten.",
    price: "Statt $24.90",
  },
  {
    title: "Feste & Traditionen im deutschsprachigen Raum",
    img: "bonus-04-feste.webp",
    w: 700,
    h: 1022,
    text: "Themenstunden für das ganze Jahr: Advent, Nikolaus, Weihnachten, Fasching, Ostern, St. Martin, Oktoberfest und mehr aus Deutschland, Österreich und der Schweiz.",
    price: "Statt $29.90",
  },
];

const FEATURES = [
  {
    img: "icone-imprime.jpg",
    title: "Einfach ausdrucken",
    text: "Laden Sie die Entwürfe und Materialien herunter und drucken Sie sie zu Hause, in der Schule oder wo Sie möchten – in hoher Qualität, bereit für den Unterricht.",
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

const WHY = [
  "Sie sparen Stunden an Vorbereitung: Jede Stunde ist fertig – mit Lernzielen, Zeitplan und Aktivitäten.",
  "Jede Stunde folgt einem durchdachten Ablauf, damit Ihre Lernenden verstehen, üben und behalten.",
  "Interaktive Aktivitäten halten die ganze Gruppe von Anfang bis Ende aktiv.",
  "Ein klarer Grammatik-Fokus pro Stunde sorgt für sichtbare Fortschritte.",
  "Ihr Unterricht wird strukturierter und professioneller – Woche für Woche in gleichbleibender Qualität.",
];

const FOR_WHOM = [
  "DaF/DaZ-Lehrkräfte, die Zeit bei der Unterrichtsvorbereitung sparen möchten.",
  "Sprachschulen und Institute, die einheitliche Unterrichtsinhalte brauchen.",
  "Privatlehrkräfte, die Deutsch vor Ort oder online unterrichten.",
  "Neue Lehrkräfte, die eine verlässliche Grundlage für ihren Unterricht suchen.",
  "Alle Lehrkräfte, deren Lernende schneller Fortschritte im Deutschen machen sollen.",
];

const OFFER_ITEMS = [
  "Alle Materialien druckfertig und direkt im Unterricht einsetzbar.",
  HEADLINE,
  "Jede Stunde mit Lernzielen, Zeitplan, Wortschatz, Aktivitäten und Grammatik-Fokus",
  "Bonus 01: 100 Fünf-Minuten-Spiele zum Aufwärmen und Auflockern",
  "Bonus 02: Der-Die-Das Flashcards – Artikel farbig lernen",
  "Bonus 03: Punkte- & Belohnungssystem – Level-up von A1 bis B1",
  "Bonus 04: Feste & Traditionen im deutschsprachigen Raum",
  "Fertige Materialien als PDF und in digitaler Form",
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
        <strong>Die Materialien sind zu 100 % digital</strong>, aber <strong>sofort druckbar</strong> – mit jedem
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
        entsprechen, erhalten Sie Ihr Geld vollständig zurück – ohne Aufwand und ohne Fragen.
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
      className={`clay-orb inline-flex ${dims} shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white`}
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
              <Mark>150 fertige Deutsch-Unterrichtsentwürfe</Mark>, noch heute herunterladen und{" "}
              <Mark>direkt im Unterricht einsetzen!</Mark>
            </h1>

            <Image
              src={`${IMG}/entwuerfe-hauptbild.webp`}
              alt={KIT}
              width={1385}
              height={1040}
              priority
              className="mx-auto mt-7 w-full"
            />

            <p className="mt-7 text-lg font-medium leading-relaxed text-ink-strong/90 sm:text-xl">
              Komplette, sofort einsetzbare Deutschstunden mit{" "}
              <SoftMark>Lernzielen, Zeitplan, Wortschatz, Aktivitäten und Grammatik-Fokus</SoftMark> – damit Sie Stunden
              an Vorbereitung sparen und Ihre Lernenden schneller Fortschritte machen.
            </p>

            <CheckList items={HERO_BULLETS} onYellow className="mt-8 w-full text-left" />

            <CtaButton href="#oferta" className="mt-10">
              JA, ICH WILL ALLE ENTWÜRFE
            </CtaButton>
          </Container>
        </YellowSlab>

        {/* 2 · O que inclui */}
        <LightSection>
          <Container>
            <h2 className={`${display} text-center text-3xl font-black leading-[1.1] tracking-tight text-ink sm:text-4xl md:text-5xl`}>
              Was ist in den <span className="text-love-500">150 fertigen Deutsch-Unterrichtsentwürfen</span> enthalten?
            </h2>

            <CheckList items={INCLUDES_TOP} className="mt-10" />

            <Image
              src={`${IMG}/entwuerfe-hauptbild.webp`}
              alt={`Materialien: ${KIT}`}
              width={1385}
              height={1040}
              className="mt-8 w-full"
            />

            <CheckList items={INCLUDES_BOTTOM} className="mt-10" />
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
                  <span className="clay-orb inline-flex h-[84px] w-[84px] items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white">
                    <Check className="h-11 w-11" strokeWidth={3.5} />
                  </span>
                )}
                <span className={`${display} text-2xl font-extrabold text-ink`}>{badge.label}</span>
              </div>
            ))}
          </Container>
        </LightSection>

        {/* 4 · Você terá acesso a + 5 · Datas + 6 · Bônus */}
        <YellowSlab id="conteudo">
          <Container>
            <SectionTitle onYellow>
              Mit den <Mark>150 fertigen Deutsch-Unterrichtsentwürfen</Mark> erhalten Sie:
            </SectionTitle>

            <article className="clay-red-card mt-10 flex flex-col gap-5 rounded-[32px] p-4 sm:p-8">
              <h3 className={`${display} px-2 text-center text-2xl font-extrabold leading-tight text-ink-strong`}>
                150 komplette Unterrichtsstunden, sofort einsetzbar
              </h3>
              <Image src={`${IMG}/entwuerfe-hauptbild.webp`} alt={KIT} width={1385} height={1040} className="w-full" />
            </article>

            <h3 className={`${display} mt-12 text-center text-2xl font-extrabold leading-tight text-ink-strong sm:text-3xl`}>
              <Mark>Jeder Entwurf</Mark> enthält:
            </h3>

            <div className="mt-8 flex flex-col gap-6">
              {LESSON_PARTS.map(({ icon: Icon, title, text }) => (
                <article key={title} className="clay-red-card flex items-start gap-4 rounded-[28px] p-5 sm:p-7">
                  <IconOrb>
                    <Icon className="h-7 w-7" strokeWidth={2.5} />
                  </IconOrb>
                  <div>
                    <h4 className={`${display} text-xl font-extrabold leading-tight text-ink-strong`}>{title}</h4>
                    <p className="mt-2 text-base font-medium leading-relaxed text-ink-strong/85">{text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <CtaButton href="#oferta">JA, ICH WILL ALLE ENTWÜRFE</CtaButton>
            </div>
          </Container>

          {/* 5 · Datas */}
          <Container className="mt-16">
            <div className="clay-red-card flex flex-col items-center gap-6 rounded-[48px] px-6 py-10 text-center">
              <h2 className={`${display} text-3xl font-black leading-[1.15] tracking-tight text-ink-strong sm:text-4xl md:text-5xl`}>
                Wenn Sie am <Mark>12., 13. oder 14. Dezember</Mark> kaufen, erhalten Sie zusätzlich
              </h2>
              <IconOrb>
                <ChevronsDown className="h-8 w-8" strokeWidth={3} />
              </IconOrb>
            </div>
          </Container>

          {/* 6 · Bônus */}
          <Container className="mt-16">
            <SectionTitle onYellow>
              <Mark>Exklusive Boni</Mark> für einen noch besseren Unterricht
            </SectionTitle>
            <div className="mt-8 flex justify-center">
              <IconOrb>
                <Gift className="h-8 w-8" strokeWidth={2.5} />
              </IconOrb>
            </div>
            <p className="mt-8 text-center text-lg font-medium leading-relaxed text-ink-strong/90">
              Wenn Sie jetzt kaufen, erhalten Sie nicht nur alle Entwürfe, sondern auch <SoftMark>exklusive Boni</SoftMark>
              , die Ihren Deutschunterricht lebendiger, anschaulicher und motivierender machen.
            </p>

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
              <CtaButton href="#oferta">JA, ICH WILL ALLE ENTWÜRFE</CtaButton>
            </div>
          </Container>
        </YellowSlab>

        {/* 7 · Recursos práticos */}
        <LightSection>
          <Container>
            <h2 className={`${display} clay-text-gradient text-center text-5xl font-black leading-[1.1] tracking-tight md:text-6xl`}>
              Weniger Vorbereitung, mehr Lernerfolg!
            </h2>
            <div className="mt-8 flex justify-center">
              <IconOrb>
                <ChevronsDown className="h-8 w-8" strokeWidth={3} />
              </IconOrb>
            </div>

            <div className="mx-auto mt-12 flex max-w-[480px] flex-col gap-8">
              {FEATURES.map((f) => (
                <div key={f.title} className="clay-card flex flex-col items-center gap-4 rounded-[32px] p-8 text-center">
                  <Image
                    src={`${IMG}/${f.img}`}
                    alt=""
                    width={512}
                    height={512}
                    className="h-32 w-32 object-contain mix-blend-multiply"
                  />
                  <h3 className={`${display} text-2xl font-extrabold leading-tight text-ink`}>{f.title}</h3>
                  <p className="text-base font-medium leading-relaxed text-muted">{f.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </LightSection>

        {/* 8 · Por que + Para quem */}
        <YellowSlab>
          <Container>
            <SectionTitle onYellow>
              Warum verändern die <Mark>150 fertigen Deutsch-Unterrichtsentwürfe</Mark> Ihren Unterricht?
            </SectionTitle>

            <Image
              src={`${IMG}/entwuerfe-hauptbild.webp`}
              alt={`Materialien: ${KIT}`}
              width={1385}
              height={1040}
              className="mt-8 w-full"
            />

            <div className="clay-red-card mt-8 rounded-[32px] p-6 sm:p-8">
              <CheckList items={WHY} onYellow />
            </div>

            <SectionTitle onYellow className="mt-14">
              Für wen ist dieses Material ideal?
            </SectionTitle>

            <div className="clay-red-card mt-10 rounded-[32px] p-6 sm:p-8">
              <CheckList items={FOR_WHOM} onYellow />
            </div>
          </Container>
        </YellowSlab>

        {/* 9 · Oferta */}
        <LightSection id="oferta" className="scroll-mt-20">
          <Container>
            <SectionTitle>Ein besonderes Angebot für Sie</SectionTitle>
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
                    src={`${IMG}/entwuerfe-hauptbild.webp`}
                    alt={KIT}
                    width={1385}
                    height={1040}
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
                    Statt $127.00
                  </p>
                  <p className={`${display} mt-1 text-2xl font-black tracking-wide`}>Nur heute</p>
                  <p className={`${display} mt-1 text-8xl font-black leading-none tracking-tight`}>$10</p>
                  <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#1a1a1a] shadow-[var(--shadow-clay-orb)]">
                    <TriangleAlert className="h-4 w-4 text-[#dd0000]" strokeWidth={2.75} />
                    Zahlung in Ihrer Landeswährung möglich.
                  </p>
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
                anzusehen: Wenn sie nicht Ihren Erwartungen entsprechen, erhalten Sie Ihr Geld vollständig zurück – ganz
                ohne Aufwand.
              </p>
              <CtaButton href={CHECKOUT_URL} className="sm:min-w-[320px]">
                JETZT KAUFEN
              </CtaButton>
            </div>
          </Container>
        </YellowSlab>

        {/* 11 · Quem somos + FAQ */}
        <LightSection>
          <Container>
            <h2 className={`${display} clay-text-gradient text-center text-5xl font-black leading-[1.1] tracking-tight md:text-6xl`}>
              Wer sind wir?
            </h2>

            <div className="mt-10 flex justify-center">
              <span className="clay-orb inline-flex h-[180px] w-[180px] items-center justify-center rounded-full bg-gradient-to-br from-[#3a3a3a] to-[#111111] text-[#ffce00]">
                <GraduationCap className="h-24 w-24" strokeWidth={1.75} />
              </span>
            </div>

            <div className="clay-card mt-12 rounded-[32px] p-6 text-base font-medium leading-relaxed text-muted sm:p-8 sm:text-lg [&_strong]:font-bold [&_strong]:text-ink">
              Hallo, liebe Lehrkraft! 👋
              <br />
              <br />
              Wir sind ein <strong>Team von Deutschlehrkräften</strong> und wissen genau, wie viel Zeit die
              Unterrichtsvorbereitung kostet: Themen auswählen, Aktivitäten planen, Wortschatz zusammenstellen und
              überlegen, wie man den Fortschritt jedes Lernenden überprüft.
              <br />
              <br />
              Deshalb haben wir begonnen, <strong>unsere eigenen Stunden als komplette Unterrichtsentwürfe</strong>{" "}
              aufzuschreiben – mit Lernzielen, Zeitplan, Wortschatz, Aktivitäten und Grammatik-Fokus –, damit wir nicht
              jede Woche bei null anfangen müssen.
              <br />
              <br />
              Immer mehr Kolleginnen und Kollegen fragten nach diesen Entwürfen für ihre eigenen Kurse. Da wurde uns klar:{" "}
              <strong>Wir können noch viel mehr Lehrkräften helfen, besser und entspannter zu unterrichten</strong> ✨
              <br />
              <br />
              Heute haben wir alles in einem Paket zusammengefasst: <strong>{KIT}</strong>, ergänzt durch Materialien, die
              Ihren Unterricht lebendiger, anschaulicher und motivierender machen.
              <br />
              <br />
              Wir glauben: <strong>Eine Lehrkraft mit Zeit und guten Werkzeugen verändert den Lernerfolg ihrer
              Lernenden</strong> – und wir hoffen, dass Sie diesen Unterschied schon in Ihrer nächsten Stunde spüren.
              <br />
              <br />
              Herzlich willkommen! 💛
            </div>

            <div className="mt-10 flex justify-center">
              <CtaButton href={CHECKOUT_URL} className="sm:min-w-[320px]">
                JETZT KAUFEN
              </CtaButton>
            </div>

            {/* FAQ */}
            <div className="mt-20 text-center">
              <p className={`${display} clay-text-gradient text-7xl font-black leading-none tracking-tight sm:text-8xl`}>FAQ</p>
              <h2 className={`${display} mt-3 text-2xl font-black tracking-wide text-ink sm:text-3xl`}>Häufige Fragen</h2>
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
        className={`${display} clay-orb inline-flex items-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 px-5 py-1.5 text-base font-black tracking-widest text-white`}
      >
        GRATIS
      </span>
    </div>
  );
}
