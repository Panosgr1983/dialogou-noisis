import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  CreditCard,
  Euro,
  Heart,
  HeartHandshake,
  Mail,
  MessageCircle,
  Monitor,
  Phone,
  RefreshCw,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { FadeSlideshow } from "@/components/FadeSlideshow";
import posterHero from "@/assets/seminar-poster-hero.jpg";
import posterA from "@/assets/seminar-poster-a.jpg";
import posterB from "@/assets/seminar-poster-b.jpg";

const SEMINAR_POSTERS = [
  { src: posterHero, alt: "Αφίσα σεμιναρίου «Γονέας στην Πράξη»" },
  { src: posterA, alt: "Αφίσα σεμιναρίου «Γονέας στην Πράξη» — εκδοχή Α" },
  { src: posterB, alt: "Αφίσα σεμιναρίου «Γονέας στην Πράξη» — εκδοχή Β" },
];

const SEMINAR_URL = "https://goneas-stin-praxi.vercel.app";
const REGISTER_URL = `${SEMINAR_URL}/#eggrafi`;

const SEMINAR_PHONES = ["694 706 9309", "697 472 9784"];
const SEMINAR_PHONE_TEL = ["+306947069309", "+306974729784"];

const TITLE = `Γονέας στην Πράξη — Διαδικτυακό σεμινάριο | ${SITE.name}`;
const DESCRIPTION =
  "Βιωματικό διαδικτυακό σεμινάριο για γονείς παιδιών και εφήβων: συνειδητή γονεϊκότητα, επικοινωνία, όρια και σύνδεση. Σάββατο 6 Φεβρουαρίου 2027, 17:00–19:00, μέσω Zoom. Συμμετοχή 35€.";

export const Route = createFileRoute("/seminaria")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE.url}/seminaria` },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/seminaria` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationEvent",
          name: "Γονέας στην Πράξη — Διαδικτυακό σεμινάριο",
          description: DESCRIPTION,
          startDate: "2027-02-06T17:00:00+02:00",
          endDate: "2027-02-06T19:00:00+02:00",
          eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          location: {
            "@type": "VirtualLocation",
            url: SEMINAR_URL,
          },
          organizer: {
            "@type": "Organization",
            name: SITE.name,
            url: SITE.url,
          },
          offers: {
            "@type": "Offer",
            price: "35",
            priceCurrency: "EUR",
            url: REGISTER_URL,
          },
          url: `${SITE.url}/seminaria`,
        }),
      },
    ],
  }),
  component: SeminariaPage,
});

const PHRASES = [
  "«Δεν έχω αρκετό χρόνο για το παιδί μου.»",
  "«Ξέρω τι πρέπει να κάνω, αλλά όταν έρχεται η δύσκολη στιγμή τα ξεχνάω όλα.»",
  "«Βάζω όρια και καταλήγουμε να μαλώνουμε.»",
  "«Μερικές φορές φωνάζω και μετά νιώθω ενοχές.»",
  "«Θέλω να είμαι πιο κοντά του, αλλά η καθημερινότητα με παρασύρει.»",
];

const PILLARS = [
  {
    icon: HeartHandshake,
    title: "Συναισθηματική σύνδεση",
    text: "Πώς χτίζεται η σχέση μέσα στην καθημερινότητα, όχι μόνο στις γιορτές.",
  },
  {
    icon: ShieldCheck,
    title: "Όρια με σταθερότητα",
    text: "Όρια που δεν καταλήγουν σε μάχη και δεν χάνονται την επόμενη μέρα.",
  },
  {
    icon: MessageCircle,
    title: "Δύσκολες συμπεριφορές",
    text: "Τι κάνουμε όταν το παιδί φωνάζει, κλαίει ή κλείνεται στον εαυτό του.",
  },
  {
    icon: Heart,
    title: "Συναισθηματική αναγνώριση",
    text: "Ονομάζουμε το συναίσθημα πριν διαχειριστούμε τη συμπεριφορά.",
  },
  {
    icon: Clock,
    title: "Ποιοτικός χρόνος",
    text: "Δέκα λεπτά παρουσίας αξίζουν περισσότερο από τρεις ώρες με το κινητό.",
  },
  {
    icon: RefreshCw,
    title: "Επανόρθωση μετά τη σύγκρουση",
    text: "Όλοι φωνάζουμε. Το ζήτημα είναι τι κάνουμε μετά.",
  },
  {
    icon: Wrench,
    title: "Ρεαλιστικές λύσεις",
    text: "Για γονείς που δουλεύουν, με βάρδιες, με δύο παιδιά και λίγο χρόνο.",
  },
];

const FACTS = [
  { icon: CalendarDays, label: "Πότε", value: "Σάββατο 6 Φεβρουαρίου 2027" },
  { icon: Monitor, label: "Πού", value: "Online μέσω Zoom" },
  { icon: Clock, label: "Ώρα & διάρκεια", value: "17:00–19:00 · 2 ώρες" },
  { icon: Euro, label: "Συμμετοχή", value: "35€" },
  { icon: CreditCard, label: "Τρόποι πληρωμής", value: "IRIS · Τραπεζική κατάθεση · Revolut" },
];

function SeminariaPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:px-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="eyebrow">Διαδικτυακό σεμινάριο μέσω Zoom</span>
            <h1 className="mt-3 font-serif text-4xl leading-[1.05] tracking-[-0.02em] text-ink md:text-6xl">
              Γονέας στην <span className="text-primary">Πράξη</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Από τη γνώση στην καθημερινή σχέση με το παιδί. Ένα βιωματικό σεμινάριο για τη
              συνειδητή γονεϊκότητα, την επικοινωνία, τα όρια και τη σύνδεση.
            </p>
            <p className="mt-2 text-sm font-medium text-primary">
              Αφορά γονείς παιδιών και εφήβων.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground">
                <CalendarDays className="h-3.5 w-3.5 text-primary" />
                Σάββατο 6 Φεβρουαρίου 2027
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground">
                <Clock className="h-3.5 w-3.5 text-primary" />
                17:00–19:00
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground">
                <Monitor className="h-3.5 w-3.5 text-primary" />
                Online μέσω Zoom
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground">
                <Euro className="h-3.5 w-3.5 text-primary" />
                Συμμετοχή 35€
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
              >
                Δήλωσε συμμετοχή
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={SEMINAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-primary/40"
              >
                Δες όλες τις πληροφορίες
              </a>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Θέσεις περιορισμένες · Τηλέφωνα συμμετοχών: {SEMINAR_PHONES.join(" · ")}
            </p>
          </div>

          <div className="mx-auto w-full max-w-sm">
            <FadeSlideshow
              images={SEMINAR_POSTERS}
              alt="Αφίσες σεμιναρίου «Γονέας στην Πράξη»"
              intervalMs={5000}
              className="border border-border shadow-[0_20px_60px_-25px_rgba(14,27,26,0.35)]"
            />
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="max-w-2xl">
            <span className="eyebrow">Σου έχει συμβεί;</span>
            <h2 className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
              Μήπως έχεις πει κάποια από αυτές τις φράσεις;
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PHRASES.map((phrase) => (
              <blockquote
                key={phrase}
                className="rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed text-foreground/85 shadow-sm"
              >
                {phrase}
              </blockquote>
            ))}
          </div>
          <p className="mt-6 text-base font-medium text-ink">
            Αν αναγνωρίζεις τον εαυτό σου σε κάτι από τα παραπάνω, αυτό το σεμινάριο είναι για
            εσένα.
          </p>
        </div>
      </section>

      <section className="bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="max-w-2xl">
            <span className="eyebrow">Το πρόγραμμα</span>
            <h2 className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
              Επτά πράγματα που θα δουλέψουμε μαζί
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg leading-snug text-ink">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <span className="eyebrow">Πρακτικά</span>
            <h2 className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
              Τι πρέπει να ξέρεις
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {FACTS.map((fact) => (
                <div key={fact.label} className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    <fact.icon className="h-4 w-4 text-primary" />
                    {fact.label}
                  </div>
                  <p className="mt-2 text-sm font-medium text-ink">{fact.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-secondary/30 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Εισηγήτρια
              </p>
              <p className="mt-2 font-serif text-lg text-ink">Ευδοκία Τίντζη Σαββιδάκη</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Κοινωνική Ψυχολόγος · Συνθετική Σύμβουλος Ψυχικής · Επόπτρια
              </p>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Κράτησε τη θέση σου
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-serif text-4xl text-ink">35€</span>
                <span className="text-sm text-muted-foreground">συμμετοχή</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Συμπλήρωσε τα στοιχεία σου για να κρατήσεις τη θέση σου. Θα λάβεις email με τις
                λεπτομέρειες και οδηγίες πληρωμής.
              </p>

              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
              >
                Δήλωσε συμμετοχή
                <ArrowRight className="h-4 w-4" />
              </a>

              <div className="mt-5 rounded-xl bg-secondary/40 p-4 text-xs leading-relaxed text-muted-foreground">
                <p className="font-semibold text-foreground">Τρόποι πληρωμής</p>
                <p className="mt-1">IRIS · Τραπεζική κατάθεση · Revolut</p>
              </div>

              <div className="mt-5 space-y-2 border-t border-border pt-5 text-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Τηλέφωνα για συμμετοχές
                </p>
                {SEMINAR_PHONES.map((phone, i) => (
                  <a
                    key={phone}
                    href={`tel:${SEMINAR_PHONE_TEL[i]}`}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary"
                  >
                    <Phone className="h-4 w-4 text-primary" />
                    {phone}
                  </a>
                ))}
                <a
                  href={`mailto:${SITE.emails[0]}`}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  {SITE.emails[0]}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-secondary/40 py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
          <h2 className="font-serif text-3xl leading-[1.15] tracking-[-0.02em] text-ink md:text-4xl">
            Η γονεϊκότητα δεν είναι τελειότητα. Είναι σχέση.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Σάββατο 6 Φεβρουαρίου 2027, 17:00–19:00, online μέσω Zoom · Συμμετοχή 35€.
          </p>
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
          >
            Δήλωσε συμμετοχή
            <ArrowRight className="h-4 w-4" />
          </a>
          <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Check className="h-3.5 w-3.5 text-primary" />
            Τα στοιχεία σου δεν κοινοποιούνται σε τρίτους.
          </p>
        </div>
      </section>
    </>
  );
}
