import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  Clock,
  FileText,
  Heart,
  HeartHandshake,
  ListChecks,
  Mail,
  MessageCircle,
  MessageSquare,
  Monitor,
  Phone,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { SITE } from "@/lib/site";
import posterHero from "@/assets/seminar-poster-hero.jpg";
import posterOne from "@/assets/seminar-poster-1.jpg";
import posterTwo from "@/assets/seminar-poster-2.jpg";
import posterFour from "@/assets/seminar-poster-4.jpg";

const SEMINAR_URL = "https://goneas-stin-praxi.vercel.app";
const REGISTER_URL = `${SEMINAR_URL}/#eggrafi`;

const TITLE = `Γονέας στην Πράξη — Διαδικτυακό σεμινάριο | ${SITE.name}`;
const DESCRIPTION =
  "Διαδικτυακό σεμινάριο για γονείς: πρακτικά εργαλεία για σύνδεση, όρια και δύσκολες συμπεριφορές. Σάββατο 30 Ιανουαρίου 2027, 10:00–13:00, μέσω Zoom.";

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
          startDate: "2027-01-30T10:00:00+02:00",
          endDate: "2027-01-30T13:00:00+02:00",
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

const MATERIALS = [
  { icon: FileText, text: "Parenting Plan δικό του" },
  { icon: BookOpen, text: "Workbook με τις ασκήσεις" },
  { icon: ListChecks, text: "Daily Checklist" },
  { icon: MessageSquare, text: "Φράσεις έτοιμες για χρήση" },
  { icon: ShieldCheck, text: "Τεχνικές ορίων με σεβασμό" },
  { icon: CalendarDays, text: "Σχέδιο για τις 7 πρώτες μέρες" },
];

const FACTS = [
  { icon: CalendarDays, label: "Πότε", value: "Σάββατο 30 Ιανουαρίου 2027" },
  { icon: Monitor, label: "Πού", value: "Online μέσω Zoom" },
  { icon: Clock, label: "Διάρκεια", value: "3 ώρες · 10:00–13:00" },
  { icon: Sparkles, label: "Περιλαμβάνει", value: "Parenting Plan, Workbook, Checklist, Ασκήσεις" },
];

const GALLERY = [
  { src: posterOne, alt: "Αφίσα: Σου έχει συμβεί να σκεφτείς…" },
  { src: posterTwo, alt: "Αφίσα: 7 μικρές στιγμές σύνδεσης" },
  { src: posterFour, alt: "Αφίσα: Το αναλυτικό πρόγραμμα του σεμιναρίου" },
];

function SeminariaPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:px-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="eyebrow">Διαδικτυακό σεμινάριο για γονείς</span>
            <h1 className="mt-3 font-serif text-4xl leading-[1.05] tracking-[-0.02em] text-ink md:text-6xl">
              Γονέας στην <span className="text-primary">Πράξη</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Δεν χρειάζεται να είσαι τέλειος γονιός. Χρειάζεται να μπορείς να συνδέεσαι με το παιδί
              σου μέσα στην πραγματική ζωή.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground">
                <CalendarDays className="h-3.5 w-3.5 text-primary" />
                Σάββατο 30 Ιανουαρίου 2027
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground">
                <Monitor className="h-3.5 w-3.5 text-primary" />
                Online μέσω Zoom
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground">
                <Clock className="h-3.5 w-3.5 text-primary" />3 ώρες · 10:00–13:00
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
                Δες το αναλυτικό πρόγραμμα
              </a>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Επί πληρωμή · Θέσεις περιορισμένες</p>
          </div>

          <div className="mx-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-2xl border border-border shadow-[0_20px_60px_-25px_rgba(14,27,26,0.35)]">
              <img
                src={posterHero}
                alt="Αφίσα του σεμιναρίου «Γονέας στην Πράξη»"
                className="block h-auto w-full"
                loading="eager"
              />
            </div>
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
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:px-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="mx-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-2xl border border-border shadow-[0_20px_60px_-25px_rgba(14,27,26,0.35)]">
              <img
                src={posterTwo}
                alt="Αφίσα: 7 μικρές στιγμές σύνδεσης"
                className="block h-auto w-full"
                loading="lazy"
              />
            </div>
          </div>

          <div>
            <span className="eyebrow">Τι θα πάρεις</span>
            <h2 className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
              Δεν θα φύγεις μόνο με σημειώσεις.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Η γνώση έχει αξία όταν μπορεί να εφαρμοστεί. Φεύγεις με υλικό που χρησιμοποιείς από
              την επόμενη κιόλας μέρα.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {MATERIALS.map((item) => (
                <li
                  key={item.text}
                  className="flex items-start gap-3 rounded-xl border border-border bg-secondary/30 p-4 text-sm text-foreground"
                >
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Όλα σε ψηφιακή μορφή, με email τη Δευτέρα μετά το σεμινάριο. Δικά σου, δεν τα
              παίρνουμε πίσω.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-16 md:py-24">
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
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
              <h3 className="font-serif text-2xl text-ink">Κράτησε τη θέση σου</h3>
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

              <div className="mt-5 space-y-2 border-t border-border pt-5 text-sm">
                <a
                  href={`tel:${SITE.phonesTel[0]}`}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {SITE.phones[0]}
                </a>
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

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <span className="eyebrow">Το σεμινάριο σε εικόνες</span>
              <h2 className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
                Μικρές στιγμές. Μεγάλη σημασία.
              </h2>
            </div>
            <a
              href={SEMINAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Όλες οι πληροφορίες <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {GALLERY.map((image) => (
              <a
                key={image.alt}
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
          <h2 className="font-serif text-3xl leading-[1.15] tracking-[-0.02em] text-ink md:text-4xl">
            Η γονεϊκότητα δεν είναι τελειότητα. Είναι σχέση.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Σάββατο 30 Ιανουαρίου 2027, 10:00–13:00, online μέσω Zoom.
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
