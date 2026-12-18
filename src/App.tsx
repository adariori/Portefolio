import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Menu,
  X,
  MapPin,
  Mail,
  Phone,
  Download,
  Send,
  Check,
  Code2,
  Palette,
  Server,
  Wrench,
  Sparkles,
  GraduationCap,
  ExternalLink,
  ChevronRight,
  Calendar,
  Award,
  Briefcase,
  Globe,
  LayoutGrid,
  Atom,
  Copy,
  Languages,
} from "lucide-react";

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}
function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
import { Reveal, SectionHead, Counter } from "./components/helpers";
import { skills, skillLevels, type SkillLevel, projects, journey, services, values, certification, languages, PROFILE } from "./data";

const NAV = [
  { id: "apropos", fr: "À propos", en: "About" },
  { id: "competences", fr: "Stack", en: "Stack" },
  { id: "projets", fr: "Projets", en: "Projects" },
  { id: "parcours", fr: "Parcours", en: "Journey" },
  { id: "services", fr: "Services", en: "Services" },
  { id: "contact", fr: "Contact", en: "Contact" },
] as const;

type Lang = "fr" | "en";

const SUBJECTS: Record<Lang, string[]> = {
  fr: ["Stage", "Alternance", "Poste junior", "Mission freelance", "Autre"],
  en: ["Internship", "Work-study", "Junior role", "Freelance mission", "Other"],
};

// Optional real form endpoint (e.g. Formspree / Web3Forms). When empty, the form falls back to mailto.
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("lang") === "en" ? "en" : "fr"));
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [sent, setSent] = useState<null | "mailto" | "endpoint">(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: 0, message: "" });
  const journeyRef = useRef<HTMLDivElement>(null);
  const journeyLineRef = useRef<HTMLDivElement>(null);
  const journeyDotRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const tr = (fr: string, en: string) => (lang === "fr" ? fr : en);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "fr"
        ? "Adéliyi O. M. ARIORI OLOROUNKO — Développeur Fullstack"
        : "Adéliyi O. M. ARIORI OLOROUNKO — Full-Stack Developer";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        lang === "fr"
          ? "Portfolio d'Adéliyi O. M. Ariori Olorounko, développeur fullstack basé à Cotonou : projets, compétences, parcours et contact."
          : "Portfolio of Adéliyi O. M. Ariori Olorounko, full-stack developer based in Cotonou: projects, skills, background and contact."
      );
    localStorage.setItem("lang", lang);
  }, [lang]);

  // Timeline dot follows scroll progress through the journey cards.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = journeyRef.current;
      if (!el || !journeyLineRef.current || !journeyDotRef.current) return;
      const rect = el.getBoundingClientRect();
      const anchor = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (anchor - rect.top) / Math.max(rect.height, 1)));
      journeyLineRef.current.style.height = `${p * 100}%`;
      journeyDotRef.current.style.top = `calc(${p * 100}% - 5.5px)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
      // active section
      let cur = "";
      for (const n of NAV) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = n.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body when modal open + focus management
  useEffect(() => {
    document.body.style.overflow = selected !== null ? "hidden" : "";
  }, [selected]);

  useEffect(() => {
    if (selected === null) return;
    const previous = document.activeElement as HTMLElement | null;
    const node = modalRef.current;
    const closeBtn = node?.querySelector<HTMLButtonElement>("[data-modal-close]");
    closeBtn?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        return;
      }
      if (e.key !== "Tab" || !node) return;
      const items = Array.from(
        node.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [selected]);

  const currentProject = projects.find((p) => p.id === selected);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const subjectLabel = SUBJECTS[lang][form.subject];
    if (CONTACT_ENDPOINT) {
      setSending(true);
      setSendError(false);
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            subject: subjectLabel,
            message: form.message,
          }),
        });
        if (!res.ok) throw new Error("send failed");
        setSent("endpoint");
      } catch {
        setSendError(true);
      } finally {
        setSending(false);
      }
      return;
    }
    const subject = encodeURIComponent(`Contact portfolio — ${subjectLabel}`);
    const body = encodeURIComponent(
      `${tr("Nom", "Name")} : ${form.name}\nEmail : ${form.email}\n${tr("Type de demande", "Request type")} : ${subjectLabel}\n\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setSent("mailto");
  };

  const resetForm = () => {
    setSent(null);
    setSendError(false);
    setForm({ name: "", email: "", subject: 0, message: "" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  return (
    <div className="grain min-h-screen bg-bone text-ink font-body">
      {/* scroll progress */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-ink/10 z-[100]">
        <div className="h-full bg-accent transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>

      {/* ============ NAVBAR ============ */}
      <header className="fixed top-0 inset-x-0 z-[80]">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8 pt-4">
          <div className="flex items-center justify-between rounded-2xl border border-ink/10 bg-cream/80 backdrop-blur-xl px-4 md:px-6 py-3 shadow-[0_8px_30px_rgba(19,18,17,0.06)]">
            <a href="#top" className="flex items-center gap-2.5 group">
              <span className="w-9 h-9 rounded-xl bg-ink text-bone font-display font-bold grid place-items-center text-[15px] group-hover:bg-accent transition-colors">
                AO
              </span>
              <span className="font-display font-bold tracking-tight text-[17px] leading-none">
                Adéliyi O. M
                <span className="text-accent">.</span> ARIORI OLOROUNKO
                <span className="block text-[10px] font-body font-medium tracking-[0.18em] text-muted uppercase mt-0.5">
                  {PROFILE.title[lang]}
                </span>
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-7">
              {NAV.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  className={`link-sweep text-[13.5px] font-medium tracking-wide transition-colors ${
                    active === n.id ? "text-accent active" : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {n[lang]}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setLang(lang === "fr" ? "en" : "fr")}
                aria-label={tr("Passer le site en anglais", "Passer le site en français")}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3.5 py-2 text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-ink hover:text-bone transition-colors"
              >
                <Languages size={14} /> {lang === "fr" ? "EN" : "FR"}
              </button>
              <a
                href="#contact"
                className="hidden sm:inline-flex items-center gap-1.5 bg-ink text-bone text-[13.5px] font-semibold rounded-full px-5 py-2.5 hover:bg-accent transition-colors"
              >
                {tr("Me contacter", "Get in touch")} <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="lg:hidden w-10 h-10 grid place-items-center rounded-full border border-ink/10 bg-white"
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* mobile menu */}
          {menuOpen && (
            <div id="mobile-menu" className="lg:hidden mt-2 rounded-2xl border border-ink/10 bg-cream p-3 shadow-xl">
              {NAV.map((n, i) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl font-display font-semibold text-lg hover:bg-ink hover:text-bone transition-colors"
                >
                  <span>
                    <span className="text-accent text-xs mr-3 font-body">0{i + 1}</span>
                    {n[lang]}
                  </span>
                  <ArrowUpRight size={18} className="opacity-40" />
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setLang(lang === "fr" ? "en" : "fr");
                  setMenuOpen(false);
                }}
                className="mt-2 w-full flex items-center justify-center gap-2 rounded-xl border border-ink/15 px-4 py-3.5 text-[14px] font-semibold hover:bg-ink hover:text-bone transition-colors"
              >
                <Languages size={16} /> {tr("Switch to English", "Passer en français")}
              </button>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 bg-accent text-white font-semibold rounded-xl px-4 py-4"
              >
                {tr("Me contacter", "Get in touch")} <ArrowRight size={17} />
              </a>
            </div>
          )}
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section id="top" className="relative pt-[120px] md:pt-[150px] pb-10 overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-60 [mask-image:radial-gradient(70%_60%_at_50%_20%,black,transparent)] pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />
        <div className="absolute top-64 -left-40 w-[380px] h-[380px] rounded-full bg-amber-200/40 blur-[120px] pointer-events-none" />

        <div className="relative mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* left */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-ink/12 bg-white/70 backdrop-blur px-4 py-2 text-[12px] sm:text-[12.5px] font-medium shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  {tr(
                    "Ouvert aux opportunités — stage, alternance, junior",
                    "Open to opportunities — internship, work-study, junior"
                  )}
                  <span className="text-muted">{tr("· Cotonou ou à distance", "· Cotonou or remote")}</span>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="mt-6 font-display font-bold tracking-[-0.04em] leading-[0.9] text-[clamp(2.75rem,7.2vw,5.9rem)]">
                  {tr("DÉVELOPPEUR", "DEVELOPER")}
                  <br />
                  <span className="relative inline-block">
                    {tr("FULLSTACK", "FULL-STACK")}
                    <svg viewBox="0 0 220 14" className="absolute -bottom-2 left-0 w-full" fill="none" preserveAspectRatio="none">
                      <path d="M3 10C60 3 160 3 217 8" stroke="#FF4D00" strokeWidth="5" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="mt-5 block font-serif italic font-normal tracking-normal text-accent text-[0.52em] leading-none">
                    Front-end · Back-end · API REST
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="mt-7 max-w-[520px] text-[16px] md:text-[17px] leading-relaxed text-ink/65">
                  {tr(
                    "Basé à Cotonou, je conçois des applications web complètes : interfaces modernes, back-end solide et bases de données relationnelles, avec API REST sécurisées et tests automatisés.",
                    "Based in Cotonou, I build complete web applications: modern interfaces, solid back-end and relational databases, with secured REST APIs and automated tests."
                  )}
                </p>
              </Reveal>

              <Reveal delay={220}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projets"
                    className="group inline-flex items-center gap-2 bg-ink text-bone font-semibold text-[15px] rounded-full pl-7 pr-2.5 py-2.5 hover:bg-accent transition-all duration-300"
                  >
                    {tr("Voir mes projets", "View my projects")}
                    <span className="w-9 h-9 grid place-items-center rounded-full bg-white/15 group-hover:bg-white group-hover:text-ink transition-all">
                      <ArrowRight size={17} />
                    </span>
                  </a>
                  <a
                    href={PROFILE.cvUrl[lang]}
                    download={tr("CV-Adeliyi-ARIORI.pdf", "CV-Adeliyi-ARIORI-EN.pdf")}
                    className="inline-flex items-center gap-2 font-semibold text-[15px] rounded-full px-7 py-[15px] border-[1.5px] border-ink/15 bg-white/60 hover:border-ink hover:bg-ink hover:text-bone transition-all duration-300"
                  >
                    <Download size={17} /> {tr("Télécharger mon CV", "Download my CV")}
                  </a>
                </div>
              </Reveal>

              <Reveal delay={280}>
                <div className="mt-10 grid grid-cols-2 max-w-[340px] divide-x divide-ink/10 border-y border-ink/10">
                  {[
                    { v: 2, s: tr(" ans", " yrs"), l: tr("d'expérience", "experience") },
                    { v: 8, s: "", l: tr("projets réalisés", "projects completed") },
                  ].map((s) => (
                    <div key={s.l} className="py-5 pr-4 first:pl-0 pl-5">
                      <div className="font-display font-bold text-[28px] md:text-[32px] tracking-tight">
                        <Counter to={s.v} suffix={s.s} />
                      </div>
                      <div className="text-[12px] uppercase tracking-[0.12em] text-muted font-medium mt-1">{s.l}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* right */}
            <div className="lg:col-span-5 relative">
              <Reveal delay={150} className="relative">
                <div className="relative mx-auto max-w-[400px]">
                  {/* card behind */}
                  <div className="absolute -inset-3 rounded-[32px] border border-ink/10 rotate-[-4deg] bg-white/40" />
                  <div className="absolute -inset-3 rounded-[32px] border border-ink/10 rotate-[3deg] bg-bone-2/60" />

                  <div className="relative arch overflow-hidden border-[6px] border-white shadow-[0_30px_80px_rgba(19,18,17,0.18)] bg-white zoom-img">
                    <img
                      src="/images/profil.webp"
                      alt={tr("Portrait d'Adéliyi Ariori Olorounko", "Portrait of Adéliyi Ariori Olorounko")}
                      className="w-full h-[460px] md:h-[500px] object-cover"
                    />
                    <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-ink/85 backdrop-blur-md text-white p-4 flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-accent grid place-items-center font-display font-bold shrink-0">
                        AO
                      </div>
                      <div className="min-w-0">
                        <div className="font-display font-semibold text-[15px] leading-tight">
                          Adéliyi O. M. ARIORI OLOROUNKO
                        </div>
                        <div className="text-[12px] text-white/60">
                          {PROFILE.title[lang]}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* rotating badge */}
                  <a
                    href="#contact"
                    aria-label={tr("Disponible — me contacter", "Available — contact me")}
                    className="group absolute -top-6 -right-4 md:-right-8 w-[110px] h-[110px]"
                  >
                    <div aria-hidden className="absolute inset-0 rounded-full bg-ink text-bone animate-spin-slow">
                      <svg viewBox="0 0 100 100" className="w-full h-full p-2">
                        <defs>
                          <path id="circ" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
                        </defs>
                        <text className="fill-current" style={{ fontSize: 11.5, letterSpacing: 2.5, fontWeight: 600 }}>
                          <textPath href="#circ">
                            {tr("DISPONIBLE • DISPONIBLE • DISPONIBLE •", "AVAILABLE • AVAILABLE • AVAILABLE •")}
                          </textPath>
                        </text>
                      </svg>
                    </div>
                    <div aria-hidden className="absolute inset-0 grid place-items-center">
                      <span className="w-11 h-11 rounded-full bg-accent text-white grid place-items-center group-hover:scale-110 transition-transform">
                        <ArrowUpRight size={20} />
                      </span>
                    </div>
                  </a>

                  {/* floating code chip */}
                  <div aria-hidden className="absolute -left-6 md:-left-14 top-16 animate-float rounded-2xl border border-ink/10 bg-white/90 backdrop-blur px-4 py-3 shadow-xl">
                    <div className="flex gap-1.5 mb-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <code className="font-mono text-[12px] leading-relaxed">
                      <span className="text-purple-600">const</span>{" "}
                      <span className="text-sky-600">profil</span> = {"{"}
                      <br />
                      &nbsp;&nbsp;fullstack: <span className="text-emerald-600">true</span>,
                      <br />
                      &nbsp;&nbsp;dispo: <span className="text-emerald-600">true</span>,
                      <br />
                      &nbsp;&nbsp;remote: <span className="text-emerald-600">true</span>
                      <br />
                      {"}"}
                    </code>
                  </div>

                  {/* floating availability chip */}
                  <div className="absolute -right-2 md:-right-8 bottom-28 animate-float-delay rounded-2xl bg-white border border-ink/10 px-4 py-3 shadow-xl flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-emerald-100 grid place-items-center text-emerald-600">
                      <Briefcase size={18} />
                    </span>
                    <span>
                      <span className="block font-display font-bold text-[15px] leading-none">{tr("Disponible", "Available")}</span>
                      <span className="block text-[11px] text-muted mt-1">{tr("Stage · Alternance · Junior", "Internship · Work-study · Junior")}</span>
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ A PROPOS ============ */}
      <section id="apropos" className="scroll-mt-28 mx-auto max-w-[1280px] px-4 md:px-8 py-16 md:py-24">
        <SectionHead
          index="01"
          label={tr("À propos", "About")}
          title={tr("Développeur fullstack", "Full-stack developer")}
          accent={tr("basé à Cotonou.", "based in Cotonou.")}
        />

        {(() => {
          const [lead, ...rest] = PROFILE.about[lang].split("\n\n");
          return (
            <>
              <Reveal>
                <div className="rounded-[28px] border border-ink/10 bg-cream p-7 md:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-ink text-bone grid place-items-center">
                      <Code2 size={18} />
                    </span>
                    <span className="font-display font-bold text-[15px] uppercase tracking-[0.12em]">
                      {tr("Profil", "Profile")}
                    </span>
                    <span className="ml-auto inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent">
                      <MapPin size={13} />{" "}
                      {tr("Cotonou, Bénin — à distance ou sur place", "Cotonou, Benin — remote or on-site")}
                    </span>
                  </div>

                  <div className="mt-8 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    <div className="lg:col-span-5">
                      <p className="whitespace-pre-line font-display font-semibold text-[21px] md:text-[25px] leading-[1.4] tracking-tight text-ink">
                        {lead}
                      </p>
                      <div className="mt-7 flex flex-wrap gap-3">
                        <a
                          href={PROFILE.cvUrl[lang]}
                          download={tr("CV-Adeliyi-ARIORI.pdf", "CV-Adeliyi-ARIORI-EN.pdf")}
                          className="inline-flex items-center gap-2 bg-ink text-bone rounded-full px-6 py-3 text-[14px] font-semibold hover:bg-accent transition-colors"
                        >
                          <Download size={16} /> {tr("Télécharger mon CV", "Download my CV")}
                        </a>
                        <a href="#parcours" className="inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[14px] font-semibold border border-ink/15 hover:border-ink transition-colors">
                          {tr("Voir mon parcours", "View my journey")} <ChevronRight size={16} />
                        </a>
                      </div>
                    </div>

                    <div className="lg:col-span-7 lg:border-l lg:border-ink/10 lg:pl-10 space-y-4">
                      {rest.map((para, idx) => (
                        <p
                          key={idx}
                          className={`whitespace-pre-line text-[15.5px] md:text-[16.5px] leading-[1.8] ${
                            idx === 0 ? "text-ink/75" : "text-ink/60"
                          }`}
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-9 pt-7 border-t border-ink/10">
                    <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5">{tr("Valeurs", "Values")}</div>
                    <p className="text-[13.5px] text-ink/55 leading-relaxed mb-5">
                      {tr(
                        "Les principes qui guident ma façon de travailler, au quotidien comme sur chaque projet.",
                        "The principles that guide how I work, day to day and on every project."
                      )}
                    </p>
                    <div className="grid sm:grid-cols-3 gap-4">
                      {values.map((v) => (
                        <div key={v.title} className="rounded-xl bg-white border border-ink/10 px-4 py-4">
                          <div className="flex items-center gap-2 text-[14px] font-semibold">
                            <span className="w-6 h-6 rounded-full bg-accent/10 text-accent grid place-items-center shrink-0">
                              <Check size={13} strokeWidth={3} />
                            </span>
                            {lang === "fr" ? v.title : v.titleEn}
                          </div>
                          <p className="mt-2 text-[13px] leading-relaxed text-ink/60">
                            {lang === "fr" ? v.description : v.descriptionEn}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              <div className="mt-6 grid sm:grid-cols-3 gap-4">
                {[
                  {
                    icon: Briefcase,
                    v: "8",
                    l: tr("Projets réalisés", "Projects completed"),
                    d: tr("vitrines, apps web, gestion", "showcase sites, web apps, management"),
                  },
                  {
                    icon: Award,
                    v: "2025",
                    l: tr("Certifié dév. web", "Certified web developer"),
                    d: "King Soft Digital",
                  },
                  {
                    icon: GraduationCap,
                    v: "ESGIS",
                    l: tr("Licence AL", "Bachelor's in CS (AL)"),
                    d: tr("en cours — 2025-2026", "in progress — 2025-2026"),
                  },
                ].map((c, i) => (
                  <Reveal key={c.l} delay={i * 100}>
                    <div className="rounded-3xl bg-ink text-bone p-6 h-full hover:bg-ink-2 transition-colors group">
                      <c.icon size={20} className="text-accent" />
                      <div className="mt-4 font-display font-bold text-[30px] tracking-tight">{c.v}</div>
                      <div className="text-[13px] font-semibold mt-1">{c.l}</div>
                      <div className="text-[12px] text-white/50 mt-1">{c.d}</div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </>
          );
        })()}
      </section>

      {/* ============ COMPETENCES ============ */}
      <section id="competences" className="scroll-mt-28 border-y border-ink/10 bg-cream/60">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8 py-16 md:py-24">
          <SectionHead index="02" label="Stack" title={tr("Ma stack", "My stack")} accent={tr("au quotidien.", "day to day.")} />

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
            {[
              { icon: Code2, title: "Front-end", desc: "React, JavaScript, HTML, CSS, Tailwind CSS", key: "frontend" as const, color: "bg-accent/10 text-accent" },
              { icon: Server, title: "Back-end", desc: "Laravel & PHP, API REST, MySQL / PostgreSQL", key: "backend" as const, color: "bg-sky-100 text-sky-700" },
              {
                icon: Wrench,
                title: tr("Outils", "Tools"),
                desc: tr("Git, Docker, tests automatisés, CI/CD", "Git, Docker, automated tests, CI/CD"),
                key: "outils" as const,
                color: "bg-emerald-100 text-emerald-700",
              },
              {
                icon: Palette,
                title: tr("Langages", "Languages"),
                desc: "SQL, Shell, Python, Java, C / C++",
                key: "langages" as const,
                color: "bg-violet-100 text-violet-700",
              },
            ].map((cat, ci) => (
              <Reveal key={cat.title} delay={ci * 90}>
                <div className="h-full rounded-[24px] border border-ink/10 bg-white p-6 md:p-7 hover:shadow-[0_20px_50px_rgba(19,18,17,0.1)] hover:-translate-y-1.5 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className={`w-12 h-12 rounded-2xl grid place-items-center ${cat.color}`}>
                      <cat.icon size={22} />
                    </span>
                    <span className="font-display font-bold text-[13px] text-ink/25">0{ci + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display font-bold text-[20px] tracking-tight">{cat.title}</h3>
                  <p className="text-[13px] text-muted mt-1">{cat.desc}</p>
                  <div className="mt-6 space-y-4">
                    {skills[cat.key].core.map((s) => (
                      <SkillBar key={s.name} name={s.name} level={s.level} lang={lang} />
                    ))}
                  </div>
                  {skills[cat.key].also.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-ink/10 flex flex-wrap gap-2">
                      {skills[cat.key].also.map((s) => {
                        const meta = skillLevels[s.level];
                        const label = meta.label[lang];
                        return (
                          <span
                            key={s.name}
                            title={`${s.name} : ${label}`}
                            aria-label={`${s.name} : ${label}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-cream px-2.5 py-1 text-[11.5px] font-medium text-ink/65"
                          >
                            {s.name}
                            <span aria-hidden className="flex items-center gap-0.5">
                              {[0, 1, 2].map((i) => (
                                <span
                                  key={i}
                                  className={`w-1.5 h-1.5 rounded-full ${i < meta.steps ? "bg-accent" : "bg-ink/15"}`}
                                />
                              ))}
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150}>
            <div className="mt-6 rounded-[24px] bg-ink text-bone px-7 py-6 md:py-7 flex flex-col lg:flex-row lg:items-center gap-5 md:gap-8 overflow-hidden relative">
              <div className="absolute inset-0 bg-dots-light opacity-40 pointer-events-none" />
              <div className="relative flex items-start gap-4">
                <span className="w-12 h-12 rounded-2xl bg-accent grid place-items-center shrink-0">
                  <Sparkles size={22} className="text-white" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-[18px] md:text-[20px] tracking-tight">IA appliquée</h3>
                  <p className="mt-1.5 text-[14px] text-white/60 leading-relaxed max-w-[620px]">
                    {tr(
                      "Design front-end performant et prompting multi-IA : Arena AI, Google AI Studio, etc. Je peux aussi diriger une IA côté back-end pour produire du code conforme.",
                      "High-performance front-end design and multi-AI prompting: Arena AI, Google AI Studio, etc. I can also direct AI on the back-end to produce compliant code."
                    )}
                  </p>
                  <p className="mt-2.5 text-[13.5px] font-medium text-white/80">
                    <span className="text-accent font-semibold">{tr("Objectif", "Goal")}</span> —{" "}
                    {tr(
                      "devenir ingénieur logiciel spécialisé en IA appliquée.",
                      "become a software engineer specialized in applied AI."
                    )}
                  </p>
                </div>
              </div>
              <div className="relative lg:ml-auto flex flex-wrap gap-2 shrink-0">
                {[
                  tr("Prompting", "Prompting"),
                  tr("Design front-end", "Front-end design"),
                  tr("Direction technique d'IA", "Technical AI direction"),
                ].map((t) => (
                  <span key={t} className="text-[12.5px] font-medium border border-white/15 rounded-full px-3.5 py-1.5 bg-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ PROJETS ============ */}
      <section id="projets" className="scroll-mt-28 mx-auto max-w-[1280px] px-4 md:px-8 py-16 md:py-24">
        <SectionHead
          index="03"
          label={tr("Projets sélectionnés", "Selected projects")}
          title={tr("Du travail", "Work that")}
          accent={tr("qui parle tout seul.", "speaks for itself.")}
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90}>
              <article
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                onClick={() => setSelected(p.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(p.id);
                  }
                }}
                className="group cursor-pointer rounded-[24px] overflow-hidden border border-ink/10 bg-white hover:shadow-[0_24px_60px_rgba(19,18,17,0.12)] hover:-translate-y-1.5 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <div className="relative overflow-hidden zoom-img h-[230px]">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-accent text-white grid place-items-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {p.tags.map((t) => (
                      <span key={t} className="text-[11.5px] font-medium bg-bone border border-ink/8 rounded-full px-2.5 py-1 text-ink/60">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display font-bold text-[21px] tracking-tight group-hover:text-accent transition-colors">
                    {lang === "fr" ? p.title : p.titleEn ?? p.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] text-ink/60 leading-relaxed">
                    {lang === "fr" ? p.description : p.descriptionEn ?? p.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-ink/8 flex items-center justify-end">
                    <span className="inline-flex items-center gap-1 text-[13px] font-bold text-ink group-hover:text-accent group-hover:gap-2 transition-all">
                      {tr("Voir le détail", "View details")} <ArrowRight size={15} />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 rounded-[24px] border border-dashed border-ink/20 bg-white/50 p-7 flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <span className="w-12 h-12 rounded-2xl bg-ink text-bone grid place-items-center shrink-0">
              <GithubIcon size={22} />
            </span>
            <p className="text-[15px] text-ink/70">
              {lang === "fr" ? (
                <>
                  <strong className="text-ink">Tous mes projets</strong> sont sur GitHub — dépôts publics, code documenté
                  et démos en ligne.
                </>
              ) : (
                <>
                  <strong className="text-ink">All my projects</strong> are on GitHub — public repositories, documented
                  code and live demos.
                </>
              )}
            </p>
            <a href="https://github.com/adariori" target="_blank" rel="noopener noreferrer" className="md:ml-auto inline-flex items-center gap-2 font-semibold text-[14px] border-[1.5px] border-ink rounded-full px-6 py-3 hover:bg-ink hover:text-bone transition-all shrink-0">
              <GithubIcon size={16} /> {tr("Voir mon GitHub", "View my GitHub")}
            </a>
          </div>
        </Reveal>
      </section>

      {/* ============ PARCOURS (dark) ============ */}
      <section id="parcours" className="scroll-mt-20 relative bg-ink text-bone rounded-[32px] md:rounded-[48px] mx-3 md:mx-6 overflow-hidden">
        <div className="absolute inset-0 bg-dots-light opacity-30 pointer-events-none" />
        <div className="absolute -top-40 left-1/3 w-[500px] h-[500px] rounded-full bg-accent/20 blur-[140px] pointer-events-none" />
        <span className="absolute -top-4 right-6 font-display font-bold text-[22vw] md:text-[13rem] leading-none text-outline-light opacity-60 select-none pointer-events-none">
          04
        </span>

        <div className="relative mx-auto max-w-[1280px] px-6 md:px-12 py-16 md:py-24">
          <SectionHead
            dark
            index="04"
            label={tr("Parcours", "Journey")}
            title={tr("Mon parcours", "My journey")}
            accent={tr("formation et expérience.", "education and experience.")}
          />

          <div className="grid lg:grid-cols-12 gap-10">
            <div ref={journeyRef} className="lg:col-span-7 relative md:pl-8">
              <div aria-hidden className="hidden md:block absolute left-[3px] top-4 bottom-4 w-px">
                <div className="absolute inset-0 bg-white/15" />
                <div ref={journeyLineRef} className="absolute left-0 top-0 w-px bg-accent-bright" style={{ height: "0%" }} />
                <div
                  ref={journeyDotRef}
                  className="absolute -left-[5px] w-[11px] h-[11px] rounded-full bg-accent-bright ring-4 ring-ink shadow-[0_0_14px_rgba(255,77,0,0.65)]"
                  style={{ top: "calc(0% - 5.5px)" }}
                />
              </div>
              <div className="space-y-4">
                {journey.map((j, i) => (
                  <Reveal key={j.role} delay={i * 80}>
                    <div className={`relative rounded-[22px] border p-6 md:p-7 transition-all hover:-translate-y-1 ${j.current ? "border-accent-bright/50 bg-white/[0.06]" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"}`}>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className={`inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] rounded-full px-3 py-1.5 ${j.current ? "bg-accent text-white" : "bg-white/10 text-white/60"}`}>
                          <Calendar size={12} /> {j.period}
                        </span>
                        <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-white/45">
                          {lang === "fr" ? j.kind : j.kindEn}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display font-bold text-[20px] md:text-[22px] tracking-tight">
                        {lang === "fr" ? j.role : j.roleEn}
                      </h3>
                      <div className="text-accent-bright font-medium text-[14px] mt-0.5">
                        {lang === "fr" ? j.company : j.companyEn}
                      </div>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-white/60 whitespace-pre-line">
                        {lang === "fr" ? j.desc : j.descEn}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {(lang === "fr" ? j.tags : j.tagsEn ?? j.tags).map((t) => (
                          <span key={t} className="text-[12px] font-medium border border-white/12 rounded-full px-3 py-1 text-white/60">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <Reveal delay={100}>
                <div className="rounded-[22px] bg-bone text-ink p-7 md:p-8">
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-ink text-bone grid place-items-center">
                      <Award size={20} />
                    </span>
                    <h3 className="font-display font-bold text-[19px]">Certification</h3>
                  </div>
                  <div className="mt-5 flex gap-3 items-start">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center shrink-0 mt-0.5">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <div>
                      <span className="block text-[15px] font-semibold">
                        {lang === "fr" ? certification.name : certification.nameEn}
                      </span>
                      <span className="block text-[12.5px] text-muted mt-0.5">{certification.issuer}</span>
                      <span className="block text-[12.5px] text-muted">
                        {lang === "fr"
                          ? `${certification.period} · Mention ${certification.mention}`
                          : `${certification.periodEn} · ${certification.mentionEn}`}
                      </span>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {certification.skills.map((s) => (
                          <span key={s} className="text-[11.5px] font-medium bg-white border border-ink/10 rounded-full px-2.5 py-1 text-ink/60">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <a
                    href={PROFILE.cvUrl[lang]}
                    download={tr("CV-Adeliyi-ARIORI.pdf", "CV-Adeliyi-ARIORI-EN.pdf")}
                    className="mt-6 flex items-center justify-center gap-2 bg-ink text-bone rounded-full py-3.5 text-[14px] font-semibold hover:bg-accent transition-colors"
                  >
                    <Download size={16} /> {tr("CV PDF — 1 page", "PDF CV — 1 page")}
                  </a>
                </div>
              </Reveal>

              <Reveal delay={180}>
                <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-7">
                  <div className="font-display font-bold text-[17px]">
                    {tr("Langues & disponibilité", "Languages & availability")}
                  </div>
                  <div className="mt-4 space-y-3.5 text-[14px]">
                    {languages.map((l) => (
                      <div key={l.name}>
                        <span className="font-medium">{lang === "fr" ? l.name : l.nameEn}</span>
                        <span className="block text-[13px] text-white/50 mt-0.5">
                          {lang === "fr" ? l.level : l.levelEn}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-2.5 text-[13.5px] text-white/70 bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5">
                    <MapPin size={16} className="text-accent-bright shrink-0" />
                    {tr("Cotonou, Bénin · à distance ou sur place", "Cotonou, Benin · remote or on-site")}
                  </div>
                  <p className="mt-3 text-[13px] text-white/55 leading-relaxed">
                    {tr(
                      "Disponible pour un stage, une alternance, un poste junior ou une mission freelance.",
                      "Available for an internship, a work-study program, a junior role or a freelance mission."
                    )}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section id="services" className="scroll-mt-28 mx-auto max-w-[1280px] px-4 md:px-8 py-16 md:py-24">
        <SectionHead
          index="05"
          label="Services"
          title={tr("Ce que je peux construire", "What I can build")}
          accent={tr("pour ton prochain projet web.", "for your next web project.")}
        />
        <Reveal>
          <p className="-mt-8 mb-10 max-w-[600px] text-[15.5px] text-ink/60 leading-relaxed">
            {tr(
              "Trois façons concrètes de travailler ensemble. Disponible pour un stage, une alternance, un poste junior — ou en mission freelance, à Cotonou comme à distance.",
              "Three concrete ways to work together. Available for an internship, a work-study program, a junior role — or a freelance mission, in Cotonou or remote."
            )}
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => {
            const Icon = [Globe, LayoutGrid, Atom][i] ?? Globe;
            return (
              <Reveal key={s.n} delay={i * 90}>
                <div className="relative h-full rounded-[24px] border border-ink/10 bg-white p-7 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(19,18,17,0.12)]">
                  <div className="flex items-center justify-between">
                    <span className="w-12 h-12 rounded-2xl bg-accent/10 text-accent grid place-items-center">
                      <Icon size={22} />
                    </span>
                    <span className="font-display font-bold text-[13px] text-ink/25">/{s.n}</span>
                  </div>
                  <span className="mt-5 inline-flex self-start items-center text-[11px] font-bold uppercase tracking-[0.14em] rounded-full bg-bone border border-ink/10 px-3 py-1 text-ink/55">
                    {lang === "fr" ? s.kind : s.kindEn}
                  </span>
                  <h3 className="mt-3 font-display font-bold text-[21px] tracking-tight leading-tight">
                    {lang === "fr" ? s.title : s.titleEn}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink/60">
                    {lang === "fr" ? s.desc : s.descEn}
                  </p>
                  <ul className="mt-5 space-y-2.5 flex-1">
                    {(lang === "fr" ? s.features : s.featuresEn).map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-[13.5px] font-medium">
                        <span className="w-[22px] h-[22px] rounded-full bg-accent/10 text-accent grid place-items-center shrink-0">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full py-3 text-[14px] font-semibold bg-ink text-bone hover:bg-accent transition-colors">
                    {tr("En parler", "Let's talk")} <ArrowRight size={15} />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* process */}
        <Reveal delay={120}>
          <div className="mt-6 rounded-[24px] border border-ink/10 bg-cream p-7 md:p-9">
            <div className="flex items-center gap-3 mb-7">
              <span className="font-display font-bold text-[13px] uppercase tracking-[0.16em] text-muted">
                {tr("Ma façon de travailler", "How I work")}
              </span>
              <span className="h-px flex-1 bg-ink/10" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                [
                  "01",
                  tr("Cadrage", "Scoping"),
                  tr(
                    "Clarification du besoin, du périmètre et des attentes.",
                    "Clarifying the need, scope and expectations."
                  ),
                ],
                [
                  "02",
                  tr("Développement", "Development"),
                  tr(
                    "Code versionné sur GitHub, aperçu et points réguliers.",
                    "Code versioned on GitHub, previews and regular check-ins."
                  ),
                ],
                [
                  "03",
                  tr("Tests & vérifications", "Tests & checks"),
                  tr(
                    "Tests automatisés et vérifications avant mise en ligne.",
                    "Automated tests and checks before going live."
                  ),
                ],
                [
                  "04",
                  tr("Mise en ligne", "Go-live"),
                  tr(
                    "Déploiement, documentation et transmission du projet.",
                    "Deployment, documentation and project handover."
                  ),
                ],
              ].map(([n, t, d]) => (
                <div key={n} className="relative">
                  <div className="font-display font-bold text-[42px] leading-none text-outline">{n}</div>
                  <div className="mt-2 font-display font-bold text-[16px]">{t}</div>
                  <p className="mt-1.5 text-[13.5px] text-ink/60 leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

      </section>

      {/* ============ CONTACT + FOOTER (dark) ============ */}
      <section id="contact" className="scroll-mt-20 relative bg-ink text-bone rounded-t-[32px] md:rounded-t-[48px] overflow-hidden">
        <div className="absolute inset-0 bg-dots-light opacity-25 pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] rounded-full bg-accent/15 blur-[140px] pointer-events-none" />

        <div className="relative mx-auto max-w-[1280px] px-6 md:px-12 pt-16 md:pt-24 pb-10">
          <Reveal>
            <div className="flex items-center gap-4 mb-6">
              <span className="font-display text-[13px] font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border border-white/15 text-white/70">
                <span className="text-accent-bright mr-2">06</span> Contact
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[0.92] text-[clamp(2.3rem,6.8vw,5.8rem)]">
              {tr("UNE COLLABORATION ?", "A COLLABORATION?")}
              <br />
              <span className="font-serif italic font-normal text-accent-bright">{tr("Parlons-en.", "Let's talk.")}</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-[580px] text-white/60 text-[15.5px] leading-relaxed">
              {tr(
                "Une opportunité, un projet ou simplement une question ? Écris-moi via le formulaire ci-dessous — ton client mail s'ouvrira avec le message prérempli — ou directement par email ou téléphone.",
                "An opportunity, a project or just a question? Write to me via the form below — your mail client will open with the message pre-filled — or directly by email or phone."
              )}
            </p>
          </Reveal>

          <div className="mt-12 grid lg:grid-cols-12 gap-8">
            {/* form */}
            <Reveal className="lg:col-span-7">
              <form onSubmit={handleSend} className="rounded-[26px] border border-white/10 bg-white/[0.04] backdrop-blur p-7 md:p-9">
                {sent ? (
                  <div role="status" aria-live="polite" className="py-10 text-center">
                    <span className="mx-auto w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 grid place-items-center">
                      <Check size={28} strokeWidth={3} />
                    </span>
                    <h3 className="mt-5 font-display font-bold text-[24px]">
                      {sent === "endpoint"
                        ? tr("Message envoyé", "Message sent")
                        : tr("Ton message est prêt", "Your message is ready")}
                    </h3>
                    <p className="mt-2 text-white/55 text-[14.5px] max-w-[420px] mx-auto">
                      {sent === "endpoint"
                        ? tr(
                            `Merci${form.name ? ` ${form.name}` : ""} — ton message a bien été envoyé. Je te réponds dès que possible.`,
                            `Thank you${form.name ? ` ${form.name}` : ""} — your message has been sent. I'll get back to you as soon as possible.`
                          )
                        : tr(
                            `Merci${form.name ? ` ${form.name}` : ""} — ta messagerie s'est ouverte avec le message prérempli. Il ne reste qu'à l'envoyer.`,
                            `Thank you${form.name ? ` ${form.name}` : ""} — your mail client opened with the pre-filled message. All you have to do is send it.`
                          )}
                    </p>
                    <p className="mt-4 text-white/45 text-[13px]">
                      {tr("Rien ne s'est ouvert ?", "Nothing opened?")}{" "}
                      <a
                        href={`mailto:${PROFILE.contact.email}`}
                        className="text-accent-bright font-semibold underline underline-offset-4 hover:text-white transition-colors"
                      >
                        {tr(
                          `Écris directement à ${PROFILE.contact.email}`,
                          `Write directly to ${PROFILE.contact.email}`
                        )}
                      </a>
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-white/20 px-6 py-3 text-[14px] font-semibold hover:bg-white hover:text-ink hover:border-white transition-all"
                    >
                      {tr("Écrire un autre message", "Write another message")}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                      <label className="block">
                        <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                          {tr("Ton nom *", "Your name *")}
                        </span>
                        <input required name="name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={tr("Ex. Koffi Mensah", "e.g. Alex Johnson")} className="field" />
                      </label>
                      <label className="block">
                        <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">Email *</span>
                        <input required type="email" name="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={tr("koffi@exemple.com", "you@example.com")} className="field" />
                      </label>
                    </div>
                    <label className="block mt-5">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                        {tr("Type de demande", "Request type")}
                      </span>
                      <select name="subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: Number(e.target.value) })} className="field cursor-pointer">
                        {SUBJECTS[lang].map((b, i) => (
                          <option key={b} value={i}>{b}</option>
                        ))}
                      </select>
                    </label>
                    <label className="block mt-5">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                        {tr("Ton projet *", "Your project *")}
                      </span>
                      <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={tr(
                        "Ex. opportunité de stage/alternance, mission freelance, question sur un projet…",
                        "e.g. internship/work-study opportunity, freelance mission, question about a project…"
                      )} className="field resize-none" />
                    </label>
                    {sendError && (
                      <p role="alert" className="mt-4 rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-[13px] text-red-200 leading-relaxed">
                        {tr("L'envoi a échoué. ", "Sending failed. ")}
                        <a
                          href={`mailto:${PROFILE.contact.email}`}
                          className="font-semibold underline underline-offset-4 hover:text-white transition-colors"
                        >
                          {tr(
                            `Écris-moi directement à ${PROFILE.contact.email}`,
                            `Email me directly at ${PROFILE.contact.email}`
                          )}
                        </a>
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={sending}
                      className="group mt-7 w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-white hover:text-ink disabled:opacity-60 disabled:cursor-wait text-white font-semibold rounded-full py-4 text-[15px] transition-all"
                    >
                      {sending
                        ? tr("Envoi en cours…", "Sending…")
                        : CONTACT_ENDPOINT
                          ? tr("Envoyer le message", "Send message")
                          : tr("Préparer mon email", "Compose my email")}{" "}
                      <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                    <p className="mt-3 text-center text-[12px] text-white/35">
                      {CONTACT_ENDPOINT
                        ? tr(
                            "Ton message est envoyé directement depuis ce site. Aucune donnée n'est stockée ici.",
                            "Your message is sent directly from this site. No data is stored here."
                          )
                        : tr(
                            "Aucune donnée n'est stockée sur ce site. Ton message s'ouvrira dans ta messagerie, prêt à envoyer.",
                            "No data is stored on this site. Your message will open in your mail client, ready to send."
                          )}
                    </p>
                  </>
                )}
              </form>
            </Reveal>

            {/* infos */}
            <div className="lg:col-span-5 space-y-4">
              <Reveal delay={100}>
                <div className="rounded-[26px] bg-bone text-ink p-7">
                  <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-muted">
                    {tr("Contact direct", "Direct contact")}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="w-11 h-11 rounded-2xl bg-ink text-bone grid place-items-center shrink-0"><Mail size={18} /></span>
                    <a href={`mailto:${PROFILE.contact.email}`} className="font-display font-bold text-[17px] sm:text-[19px] hover:text-accent transition-colors break-all min-w-0">
                      {PROFILE.contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={
                        copied
                          ? tr("Adresse email copiée", "Email address copied")
                          : tr("Copier l'adresse email", "Copy email address")
                      }
                      className="ml-auto shrink-0 inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3 py-1.5 text-[12px] font-semibold hover:border-ink hover:bg-ink hover:text-bone transition-colors"
                    >
                      {copied ? <Check size={13} strokeWidth={3} /> : <Copy size={13} />}
                      {copied ? tr("Copié", "Copied") : tr("Copier", "Copy")}
                    </button>
                  </div>
                  <a href="tel:+2290161873298" className="mt-4 flex items-center gap-3 font-display font-semibold text-[17px] hover:text-accent transition-colors">
                    <span className="w-11 h-11 rounded-2xl bg-ink text-bone border border-ink/10 grid place-items-center shrink-0"><Phone size={18} /></span>
                    +229 01 61 87 32 98
                  </a>
                  <div className="mt-4 flex items-center gap-2.5 text-[13.5px] font-medium bg-white border border-ink/10 rounded-2xl px-4 py-3">
                    <MapPin size={16} className="text-accent shrink-0" />{" "}
                    {tr("Cotonou, Bénin · à distance, partout", "Cotonou, Benin · remote, anywhere")}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-7">
                  <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-white/40">
                    {tr("Mes profils", "My profiles")}
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {[
                      { icon: GithubIcon, l: "GitHub", href: "https://github.com/adariori" },
                      { icon: LinkedinIcon, l: "LinkedIn", href: "https://linkedin.com/in/adeliyi-ariori" },
                    ].map((s) => (
                      <a key={s.l} href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 border border-white/10 rounded-2xl px-4 py-3 text-[14px] font-medium hover:bg-white hover:text-ink hover:border-white transition-all group">
                        <s.icon size={17} /> {s.l}
                        <ArrowUpRight size={14} className="ml-auto opacity-40 group-hover:opacity-100" />
                      </a>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-[13px] text-white/55 bg-emerald-400/10 border border-emerald-400/20 rounded-2xl px-4 py-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    {tr(
                      "Ouvert aux opportunités — stage, alternance, poste junior ou freelance.",
                      "Open to opportunities — internship, work-study, junior role or freelance."
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* footer */}
          <div className="mt-16 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row items-center gap-4 text-[13px] text-white/45">
              <span>
                © {new Date().getFullYear()} Adéliyi O. M. ARIORI OLOROUNKO —{" "}
                {tr("Fait avec rigueur à Cotonou.", "Built with care in Cotonou.")}
              </span>
              <nav
                aria-label={tr("Navigation du pied de page", "Footer navigation")}
                className="md:mx-auto flex flex-wrap justify-center gap-x-6 gap-y-2"
              >
                {NAV.map((n) => (
                  <a key={n.id} href={`#${n.id}`} className="hover:text-white transition-colors">
                    {n[lang]}
                  </a>
                ))}
              </nav>
              <a href="#top" className="inline-flex items-center gap-2 border border-white/15 rounded-full px-4 py-2.5 hover:bg-white hover:text-ink transition-all font-medium">
                {tr("Remonter", "Back to top")} <ArrowUp size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PROJECT MODAL ============ */}
      {currentProject && (
        <div
          ref={modalRef}
          className="fixed inset-0 z-[120] flex items-end md:items-center justify-center p-0 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative w-full max-w-[880px] max-h-[92vh] overflow-y-auto rounded-t-[28px] md:rounded-[28px] bg-cream shadow-2xl">
            <div className="relative h-[280px] md:h-[340px] overflow-hidden">
              <img src={currentProject.image} alt={currentProject.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <button
                type="button"
                data-modal-close
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-11 h-11 grid place-items-center rounded-full bg-white/90 hover:bg-accent hover:text-white transition-colors"
                aria-label={tr("Fermer", "Close")}
              >
                <X size={19} />
              </button>
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end gap-3">
                <h3
                  id="project-modal-title"
                  className="font-display font-bold text-white text-[30px] md:text-[38px] tracking-tight leading-none"
                >
                  {lang === "fr" ? currentProject.title : currentProject.titleEn ?? currentProject.title}
                </h3>
              </div>
            </div>
            <div className="p-6 md:p-9">
              <p className="text-[15.5px] leading-relaxed text-ink/70">
                {lang === "fr" ? currentProject.long : currentProject.longEn ?? currentProject.long}
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {currentProject.stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-white border border-ink/10 p-4 text-center">
                    <div className="font-display font-bold text-[20px] md:text-[24px] text-accent">
                      {lang === "fr" ? s.value : s.valueEn ?? s.value}
                    </div>
                    <div className="text-[11.5px] uppercase tracking-[0.1em] text-muted font-semibold mt-1">
                      {lang === "fr" ? s.label : s.labelEn ?? s.label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted mb-2.5">
                  {tr("Stack technique", "Tech stack")}
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentProject.stack.map((t) => (
                    <span key={t} className="text-[13px] font-semibold bg-ink text-bone rounded-full px-4 py-1.5">{t}</span>
                  ))}
                </div>
              </div>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                {currentProject.demoUrl && (
                  <a href={currentProject.demoUrl} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 bg-ink text-bone rounded-full py-3.5 text-[14.5px] font-semibold hover:bg-accent transition-colors">
                    <ExternalLink size={16} /> {tr("Voir le site live", "View live site")}
                  </a>
                )}
                <a href={currentProject.repoUrl} target="_blank" rel="noopener noreferrer" className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-[14.5px] font-semibold transition-all ${currentProject.demoUrl ? "border-[1.5px] border-ink hover:bg-ink hover:text-bone" : "bg-ink text-bone hover:bg-accent"}`}>
                  <GithubIcon size={16} /> {tr("Code source GitHub", "Source code on GitHub")}
                </a>
                {!currentProject.demoUrl && (
                  <a href="#contact" onClick={() => setSelected(null)} className="flex-1 inline-flex items-center justify-center gap-2 border-[1.5px] border-ink rounded-full py-3.5 text-[14.5px] font-semibold hover:bg-ink hover:text-bone transition-all">
                    {tr("Me contacter", "Contact me")} <ArrowRight size={16} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SkillBar({ name, level, lang }: { name: string; level: SkillLevel; lang: "fr" | "en" }) {
  const meta = skillLevels[level];
  const label = meta.label[lang];
  const [w, setW] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => setW(meta.width), 200);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    const node = document.querySelector(`[data-skill="${name}"]`);
    if (node) obs.observe(node);
    else setW(meta.width);
    return () => obs.disconnect();
  }, [meta.width, name]);

  return (
    <div
      data-skill={name}
      role="progressbar"
      aria-label={`${name} : ${label}`}
      aria-valuemin={0}
      aria-valuemax={3}
      aria-valuenow={meta.steps}
    >
      <div className="flex justify-between items-center mb-1.5 gap-3">
        <span className="text-[13.5px] font-semibold">{name}</span>
        <span className="text-[11.5px] font-semibold text-ink/45 font-display whitespace-nowrap">{label}</span>
      </div>
      <div className="h-[7px] rounded-full bg-bone overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-ink to-accent transition-[width] duration-[1200ms] ease-out"
          style={{ width: `${w}%` }}
        />
      </div>
    </div>
  );
}
