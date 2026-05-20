import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/hero-jiujitsu.jpg";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Living Art Jiu-Jitsu | Academia Premium em Joinville/SC" },
      {
        name: "description",
        content:
          "Academia de Jiu-Jitsu em Joinville (Anita Garibaldi). Alto rendimento, defesa pessoal, aulas Adulto, Kids, Feminino e No-Gi em estrutura premium.",
      },
      { name: "keywords", content: "jiu-jitsu Joinville, academia jiu-jitsu Joinville, jiu-jitsu Anita Garibaldi, defesa pessoal Joinville, jiu-jitsu feminino Joinville, BJJ Kids Joinville, No-Gi Joinville" },
      { property: "og:title", content: "Living Art Jiu-Jitsu — Joinville" },
      { property: "og:description", content: "Academia premium de Jiu-Jitsu em Joinville/SC. Agende sua aula experimental gratuita." },
      { property: "og:image", content: heroImg },
      { property: "og:type", content: "website" },
      { name: "twitter:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SportsActivityLocation",
          name: "Living Art Jiu-Jitsu",
          description: "Academia premium de Jiu-Jitsu em Joinville/SC.",
          telephone: "+554796707146",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rua Gothard Kaesemodel, 641",
            addressLocality: "Joinville",
            addressRegion: "SC",
            addressCountry: "BR",
          },
          areaServed: "Joinville",
          sport: "Brazilian Jiu-Jitsu",
        }),
      },
    ],
  }),
  component: Index,
});

const WHATSAPP = "https://wa.me/5547996707146?text=Ol%C3%A1%21%20Quero%20agendar%20minha%20aula%20experimental%20gratuita%20no%20Living%20Art.";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  useReveal();
  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Coaches />
      <Benefits />
      <Modalities />
      <Schedule />
      <Structure />
      <Gallery />
      <SocialProof />
      <CTASection />
      <ContactForm />
      <Footer />
    </main>
  );
}

/* ============ NAV ============ */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["Sobre", "#sobre"],
    ["Professores", "#professores"],
    ["Modalidades", "#modalidades"],
    ["Horários", "#horarios"],
    ["Contato", "#contato"],
  ];
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/85 backdrop-blur-xl border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="w-7 h-7 border border-foreground flex items-center justify-center text-[10px] font-display tracking-widest">LA</span>
          <span className="font-display text-lg md:text-xl tracking-[0.18em]">LIVING ART</span>
        </a>
        <nav className="hidden lg:flex items-center gap-9 text-[13px] text-muted-foreground">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="hover:text-foreground transition-colors uppercase tracking-wider">
              {l}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-foreground text-background px-5 py-2.5 text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-bone transition-colors"
        >
          Aula Grátis
        </a>
        <button
          aria-label="Menu"
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`block w-6 h-px bg-foreground transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
          <span className={`block w-6 h-px bg-foreground transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px bg-foreground transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-border">
          <div className="px-5 py-6 flex flex-col gap-4">
            {links.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)} className="font-display text-2xl tracking-wider">
                {l}
              </a>
            ))}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 bg-foreground text-background py-4 text-center uppercase tracking-[0.2em] text-sm"
            >
              Aula Experimental Grátis
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ============ HERO ============ */
function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Atletas treinando Jiu-Jitsu no Living Art em Joinville"
          width={1920}
          height={1080}
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-overlay)" }} />
        <div className="absolute inset-0" style={{ background: "var(--gradient-vignette)" }} />
        <div className="absolute inset-0 tatami-texture opacity-50" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 pb-16 md:pb-24 pt-32">
        <div className="max-w-4xl">
          <div className="reveal flex items-center gap-3 mb-6">
            <span className="w-10 h-px bg-foreground" />
            <span className="text-eyebrow text-foreground/80">Joinville · SC · Anita Garibaldi</span>
          </div>
          <h1 className="reveal text-display text-[15vw] md:text-[8.5vw] lg:text-[7.5rem] leading-[0.85]">
            Jiu-Jitsu
            <br />
            <span className="text-muted-foreground">de alto</span>
            <br />
            rendimento.
          </h1>
          <p className="reveal mt-8 md:mt-10 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Transforme sua mente, fortaleça seu corpo e evolua em um ambiente técnico, moderno e acolhedor — o novo padrão de academia premium em Joinville.
          </p>
          <div className="reveal mt-10 flex flex-col sm:flex-row gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-foreground text-background px-7 py-4 text-sm uppercase tracking-[0.22em] font-medium hover:bg-bone transition-colors"
            >
              Aula Experimental Gratuita
              <span aria-hidden>→</span>
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 border border-foreground/40 px-7 py-4 text-sm uppercase tracking-[0.22em] hover:border-foreground hover:bg-foreground/5 transition-colors"
            >
              Falar no WhatsApp
            </a>
          </div>
          <div className="reveal mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-border/60 max-w-3xl">
            {[
              ["Estrutura", "Premium"],
              ["Iniciantes", "Bem-vindos"],
              ["Kids · Fem · No-Gi", "Turmas dedicadas"],
              ["Estacionamento", "No local"],
            ].map(([a, b]) => (
              <div key={a} className="bg-background p-4">
                <div className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">{a}</div>
                <div className="mt-1 text-sm font-medium">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 md:right-10 z-10 hidden md:flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-muted-foreground rotate-90 origin-bottom-right">
        <span>Scroll</span>
        <span className="w-12 h-px bg-muted-foreground" />
      </div>
    </section>
  );
}

/* ============ MARQUEE ============ */
function Marquee() {
  const items = ["Disciplina", "Técnica", "Performance", "Defesa Pessoal", "Comunidade", "Evolução", "Living Art"];
  const row = [...items, ...items, ...items];
  return (
    <div className="border-y border-border py-5 overflow-hidden bg-background">
      <div className="flex marquee whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="font-display text-2xl md:text-3xl tracking-[0.15em] mx-8 text-muted-foreground">
            {t} <span className="mx-8 text-foreground">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============ SECTION HEADER ============ */
function SectionHeader({ eyebrow, title, kicker }: { eyebrow: string; title: React.ReactNode; kicker?: string }) {
  return (
    <div className="reveal max-w-3xl">
      <div className="flex items-center gap-3">
        <span className="w-8 h-px bg-foreground" />
        <span className="text-eyebrow text-foreground/80">{eyebrow}</span>
      </div>
      <h2 className="mt-5 text-display text-5xl md:text-7xl">{title}</h2>
      {kicker && <p className="mt-6 text-muted-foreground text-base md:text-lg max-w-2xl">{kicker}</p>}
    </div>
  );
}

/* ============ ABOUT ============ */
function About() {
  return (
    <section id="sobre" className="relative py-24 md:py-36 px-5 md:px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-7">
          <SectionHeader
            eyebrow="A escola"
            title={
              <>
                Onde a arte
                <br />
                vive no tatame.
              </>
            }
          />
          <div className="reveal mt-10 space-y-6 text-muted-foreground leading-relaxed text-[15px] md:text-base">
            <p>
              <span className="text-foreground">Living Art Jiu-Jitsu</span> nasceu da convicção de que o jiu-jitsu é mais do que um esporte —
              é uma forma de viver com disciplina, técnica e propósito. Inaugurada em <span className="text-foreground">31 de janeiro de 2026</span>,
              a academia reúne metodologia de alto rendimento, ambiente acolhedor e estrutura premium em Joinville.
            </p>
            <p>
              Nossa proposta é simples e exigente ao mesmo tempo: formar praticantes técnicos, atletas competitivos e pessoas
              transformadas pelo treino. Aqui o iniciante é tratado com o mesmo respeito que o faixa-preta — porque a evolução
              começa no primeiro passo no tatame.
            </p>
          </div>
        </div>
        <div className="lg:col-span-5 grid grid-cols-2 gap-4 reveal">
          {[
            ["2026", "Fundação"],
            ["100%", "Técnico"],
            ["4", "Modalidades"],
            ["7d", "Por semana"],
          ].map(([n, l]) => (
            <div key={l} className="border border-border p-6 hover-rise">
              <div className="font-display text-5xl md:text-6xl">{n}</div>
              <div className="mt-2 text-xs tracking-[0.2em] uppercase text-muted-foreground">{l}</div>
            </div>
          ))}
          <div className="col-span-2 border border-border p-6 hover-rise">
            <div className="text-eyebrow">Filosofia</div>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Disciplina sem rigidez. Intensidade sem desrespeito. Performance sem perder a humanidade do tatame.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ COACHES ============ */
function Coaches() {
  const coaches = [
    {
      img: coach1,
      name: "Piero Larry Denis",
      role: "Faixa Preta · Head Coach",
      bio: "Especialista em alto rendimento. Histórico competitivo em equipes de elite do jiu-jitsu nacional.",
      tags: ["Alto Rendimento", "Competição", "Adulto"],
    },
    {
      img: coach2,
      name: "Fernando Henrique V P",
      role: "Professor · Técnico",
      bio: "Foco em fundamentos sólidos, evolução técnica e desenvolvimento contínuo de praticantes em todos os níveis.",
      tags: ["Fundamentos", "No-Gi", "Iniciantes"],
    },
    {
      img: coach3,
      name: "Déborah Helena",
      role: "Professora · Feminino & Defesa Pessoal",
      bio: "Referência feminina no projeto. Aulas com foco em defesa pessoal, acolhimento e empoderamento.",
      tags: ["Feminino", "Defesa Pessoal", "Kids"],
    },
  ];
  return (
    <section id="professores" className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Autoridade técnica"
          title={
            <>
              Treine com
              <br />
              quem vive a arte.
            </>
          }
          kicker="Uma equipe formada por atletas e técnicos com vivência real de competição e ensino — a referência humana por trás de cada faixa."
        />
        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {coaches.map((c) => (
            <article key={c.name} className="reveal group relative overflow-hidden border border-border bg-card hover-rise">
              <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                <img
                  src={c.img}
                  alt={c.name}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <div className="text-eyebrow text-foreground/70">{c.role}</div>
                  <h3 className="mt-2 font-display text-3xl tracking-wide">{c.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-muted-foreground leading-relaxed">{c.bio}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span key={t} className="text-[10px] uppercase tracking-[0.2em] border border-border px-2.5 py-1 text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ BENEFITS ============ */
function Benefits() {
  const items = [
    ["01", "Defesa pessoal real", "Técnicas eficientes para situações de risco do mundo real."],
    ["02", "Condicionamento", "Força funcional, mobilidade e resistência construídas no tatame."],
    ["03", "Disciplina mental", "Foco, paciência e controle emocional treinados a cada sessão."],
    ["04", "Autoestima", "Evolução visível no corpo, na postura e na forma como você se enxerga."],
    ["05", "Anti-bullying", "Para crianças e adolescentes: confiança que neutraliza o medo."],
    ["06", "Comunidade", "Um ambiente onde se evolui junto — e ninguém treina sozinho."],
  ];
  return (
    <section className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-card grain">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="O que muda em você"
          title={
            <>
              Mais que treino.
              <br />
              Uma reconstrução.
            </>
          }
        />
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {items.map(([n, t, d]) => (
            <div key={n} className="reveal bg-card p-8 md:p-10 hover-rise group">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-2xl text-muted-foreground tracking-widest">{n}</span>
                <span className="w-10 h-px bg-foreground/40 group-hover:w-16 group-hover:bg-foreground transition-all" />
              </div>
              <h3 className="mt-8 font-display text-2xl md:text-3xl tracking-wide">{t}</h3>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ MODALITIES ============ */
function Modalities() {
  const mods = [
    {
      tag: "ADULTO",
      title: "Adulto",
      desc: "Para quem quer evoluir tecnicamente, condicionar o corpo e construir disciplina real.",
      level: "Iniciante → Avançado",
      audience: "16+",
    },
    {
      tag: "KIDS",
      title: "Kids",
      desc: "Disciplina, coordenação, foco e anti-bullying em um ambiente seguro e didático.",
      level: "Adaptado por idade",
      audience: "4 a 13 anos",
    },
    {
      tag: "FEMININO",
      title: "Feminino",
      desc: "Turma exclusiva com foco em defesa pessoal, técnica e força mental.",
      level: "Todos os níveis",
      audience: "Mulheres",
    },
    {
      tag: "NO-GI",
      title: "No-Gi",
      desc: "Sem kimono. Maior agilidade, pegadas dinâmicas e aplicação para MMA e grappling.",
      level: "Intermediário",
      audience: "16+",
    },
  ];
  return (
    <section id="modalidades" className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Modalidades"
          title={
            <>
              Quatro caminhos.
              <br />
              Um mesmo tatame.
            </>
          }
        />
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {mods.map((m) => (
            <article key={m.tag} className="reveal border border-border p-7 hover-rise group relative overflow-hidden">
              <div className="absolute top-0 right-0 font-display text-[7rem] leading-none text-foreground/[0.03] group-hover:text-foreground/[0.06] transition-colors">
                {m.tag.slice(0, 1)}
              </div>
              <div className="relative">
                <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">{m.tag}</span>
                <h3 className="mt-4 font-display text-4xl tracking-wide">{m.title}</h3>
                <p className="mt-5 text-sm text-muted-foreground leading-relaxed min-h-[80px]">{m.desc}</p>
                <div className="mt-8 pt-5 border-t border-border space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground uppercase tracking-wider">Nível</span>
                    <span>{m.level}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground uppercase tracking-wider">Público</span>
                    <span>{m.audience}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ SCHEDULE ============ */
type Slot = { time: string; label: string };
const schedule: Record<string, Slot[]> = {
  SEG: [
    { time: "06:00", label: "Adulto" },
    { time: "09:00", label: "Adulto" },
    { time: "18:15", label: "Kids" },
    { time: "19:15", label: "Adulto" },
    { time: "20:20", label: "Adulto No-Gi" },
  ],
  TER: [
    { time: "06:00", label: "Adulto" },
    { time: "10:15", label: "Kids" },
    { time: "12:00", label: "Adulto" },
    { time: "19:15", label: "Adulto No-Gi" },
    { time: "20:20", label: "Feminino" },
  ],
  QUA: [
    { time: "06:00", label: "Adulto" },
    { time: "09:00", label: "Adulto No-Gi" },
    { time: "18:15", label: "Kids" },
    { time: "19:15", label: "Adulto" },
    { time: "20:20", label: "Adulto" },
  ],
  QUI: [
    { time: "06:00", label: "Adulto" },
    { time: "10:15", label: "Kids" },
    { time: "12:00", label: "Adulto No-Gi" },
    { time: "19:15", label: "Adulto" },
    { time: "20:20", label: "Feminino" },
  ],
  SEX: [
    { time: "06:00", label: "Adulto No-Gi" },
    { time: "09:00", label: "Adulto" },
    { time: "10:15", label: "Kids" },
    { time: "18:15", label: "Kids" },
    { time: "19:15", label: "Adulto" },
  ],
};

function badgeColor(label: string) {
  if (label.includes("Kids")) return "border-foreground/30";
  if (label.includes("Feminino")) return "border-foreground/50";
  if (label.includes("No-Gi")) return "border-foreground/70";
  return "border-foreground";
}

function Schedule() {
  const [day, setDay] = useState<string>("SEG");
  const days = Object.keys(schedule);
  return (
    <section id="horarios" className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-card">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Grade semanal"
          title={
            <>
              Horários.
              <br />
              Sem desculpas.
            </>
          }
          kicker="De segunda a sexta, manhã, tarde e noite. Escolha o horário que cabe na sua rotina e comece esta semana."
        />

        {/* Mobile day selector */}
        <div className="mt-12 lg:hidden">
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-5 px-5">
            {days.map((d) => (
              <button
                key={d}
                onClick={() => setDay(d)}
                className={`flex-shrink-0 px-5 py-3 font-display text-lg tracking-widest border transition-all ${
                  day === d ? "bg-foreground text-background border-foreground" : "border-border text-muted-foreground"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <div className="mt-6 border border-border divide-y divide-border">
            {schedule[day].map((s) => (
              <div key={s.time + s.label} className="flex items-center justify-between p-4">
                <span className="font-display text-2xl tracking-wider">{s.time}</span>
                <span className={`text-xs uppercase tracking-[0.2em] border px-3 py-1.5 ${badgeColor(s.label)}`}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop grid */}
        <div className="mt-16 hidden lg:grid grid-cols-5 gap-px bg-border border border-border">
          {days.map((d) => (
            <div key={d} className="bg-card">
              <div className="p-5 border-b border-border">
                <div className="font-display text-3xl tracking-widest">{d}</div>
              </div>
              <div className="divide-y divide-border">
                {schedule[d].map((s) => (
                  <div key={s.time + s.label} className="p-5 hover:bg-accent/40 transition-colors">
                    <div className="font-display text-2xl tracking-wider">{s.time}</div>
                    <div className={`mt-2 inline-block text-[10px] uppercase tracking-[0.2em] border px-2 py-1 ${badgeColor(s.label)}`}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-5 text-xs text-muted-foreground">
          {[
            ["Adulto", "border-foreground"],
            ["Adulto No-Gi", "border-foreground/70"],
            ["Feminino", "border-foreground/50"],
            ["Kids", "border-foreground/30"],
          ].map(([l, c]) => (
            <span key={l} className="flex items-center gap-2">
              <span className={`w-4 h-4 border ${c}`} />
              <span className="uppercase tracking-wider">{l}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ STRUCTURE ============ */
function Structure() {
  const features = [
    ["Tatame premium", "Superfície profissional, manutenção rigorosa e ambiente higienizado."],
    ["Vestiários & chuveiros", "Espaço completo para você treinar antes ou depois do trabalho."],
    ["Acessibilidade", "Banheiro adaptado e acesso pensado para todos os praticantes."],
    ["Estacionamento", "Vagas no local — chegue, treine e saia sem complicação."],
    ["Localização estratégica", "Rua Gothard Kaesemodel, 641 — bairro Anita Garibaldi, Joinville/SC."],
    ["Ambiente moderno", "Iluminação cinematográfica e design pensado para alta performance."],
  ];
  return (
    <section className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Estrutura"
            title={
              <>
                Um espaço
                <br />
                à altura.
              </>
            }
            kicker="Cada detalhe da nossa estrutura foi pensado para você focar no que importa: evoluir."
          />
          <a
            href="https://maps.google.com/?q=Rua+Gothard+Kaesemodel+641+Joinville"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal mt-10 inline-flex items-center gap-3 border border-foreground/40 px-6 py-4 text-sm uppercase tracking-[0.22em] hover:border-foreground hover:bg-foreground/5 transition-colors"
          >
            Ver no mapa →
          </a>
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-border">
          {features.map(([t, d]) => (
            <div key={t} className="reveal bg-background p-6 hover-rise">
              <h3 className="font-display text-xl tracking-wide">{t}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ GALLERY ============ */
function Gallery() {
  const imgs = [
    { src: gallery1, alt: "Tatame premium Living Art Jiu-Jitsu", span: "md:col-span-2 md:row-span-2" },
    { src: gallery2, alt: "Detalhe faixa preta", span: "" },
    { src: gallery3, alt: "Aula Kids de Jiu-Jitsu" , span: ""},
    { src: gallery4, alt: "Treino feminino", span: "md:col-span-2" },
  ];
  return (
    <section className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-card">
      <div className="max-w-7xl mx-auto">
        <SectionHeader eyebrow="Galeria" title={<>O tatame por dentro.</>} />
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {imgs.map((img, i) => (
            <div key={i} className={`reveal relative overflow-hidden group ${img.span}`}>
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ SOCIAL PROOF ============ */
function SocialProof() {
  return (
    <section className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Prova social"
            title={
              <>
                Formando
                <br />
                campeões.
              </>
            }
            kicker="Resultados reais no tapete competitivo — alunos representando a Living Art em campeonatos da IBJJF."
          />
        </div>
        <div className="lg:col-span-7 reveal">
          <article className="relative border border-border p-8 md:p-12 bg-card hover-rise">
            <div className="absolute top-0 right-0 font-display text-[10rem] md:text-[14rem] leading-none text-foreground/[0.03] select-none">
              IBJJF
            </div>
            <div className="relative">
              <div className="text-eyebrow">Destaque · 2026</div>
              <h3 className="mt-5 font-display text-4xl md:text-6xl leading-[0.9]">
                Enzo Giácomo
                <br />
                Santini Silva
              </h3>
              <p className="mt-6 text-lg text-muted-foreground">
                Campeão · Floripa Fall International Open <span className="text-foreground">IBJJF 2026</span>
              </p>
              <div className="mt-10 grid grid-cols-3 gap-px bg-border max-w-md">
                {[
                  ["1°", "Lugar"],
                  ["IBJJF", "Federação"],
                  ["2026", "Conquista"],
                ].map(([a, b]) => (
                  <div key={b} className="bg-card p-4">
                    <div className="font-display text-2xl">{a}</div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1">{b}</div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ============ CTA SECTION ============ */
function CTASection() {
  return (
    <section className="relative py-32 md:py-48 px-5 md:px-8 border-t border-border overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <img src={heroImg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 tatami-texture" />
      </div>
      <div className="relative max-w-5xl mx-auto text-center">
        <div className="reveal text-eyebrow text-foreground/70">Sua primeira vez no tatame</div>
        <h2 className="reveal mt-6 text-display text-6xl md:text-8xl lg:text-9xl leading-[0.85]">
          Seu primeiro treino
          <br />
          <span className="text-muted-foreground">começa agora.</span>
        </h2>
        <p className="reveal mt-8 max-w-xl mx-auto text-muted-foreground text-base md:text-lg">
          Sem matrícula. Sem compromisso. Apenas um convite para você sentir o que é treinar em uma academia premium.
        </p>
        <div className="reveal mt-12">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 bg-foreground text-background px-10 md:px-14 py-6 md:py-7 text-sm md:text-base uppercase tracking-[0.25em] font-medium hover:bg-bone transition-colors"
          >
            Agendar Aula Experimental Gratuita
            <span aria-hidden>→</span>
          </a>
        </div>
        <p className="reveal mt-8 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Vagas limitadas por turma · Atendimento direto via WhatsApp
        </p>
      </div>
    </section>
  );
}

/* ============ CONTACT FORM ============ */
function ContactForm() {
  const [form, setForm] = useState({ nome: "", telefone: "", email: "", objetivo: "Adulto", mensagem: "" });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Olá! Quero agendar minha aula experimental.%0A%0A*Nome:* ${encodeURIComponent(form.nome)}%0A*Telefone:* ${encodeURIComponent(form.telefone)}%0A*E-mail:* ${encodeURIComponent(form.email)}%0A*Objetivo:* ${encodeURIComponent(form.objetivo)}%0A*Mensagem:* ${encodeURIComponent(form.mensagem)}`;
    window.open(`https://wa.me/5547996707146?text=${msg}`, "_blank");
  };
  const input = "w-full bg-transparent border-b border-border focus:border-foreground py-4 outline-none text-foreground placeholder:text-muted-foreground/60 transition-colors";
  return (
    <section id="contato" className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-card">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
        <div>
          <SectionHeader
            eyebrow="Contato"
            title={
              <>
                Fale com
                <br />
                a Living Art.
              </>
            }
            kicker="Responda em segundos. Nossa equipe entra em contato pelo WhatsApp para confirmar seu horário."
          />
          <div className="reveal mt-12 space-y-6 text-sm">
            <div>
              <div className="text-eyebrow">Endereço</div>
              <p className="mt-2 text-foreground">Rua Gothard Kaesemodel, 641</p>
              <p className="text-muted-foreground">Anita Garibaldi · Joinville · SC</p>
            </div>
            <div>
              <div className="text-eyebrow">WhatsApp</div>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-foreground hover:underline">
                +55 47 99670-7146
              </a>
            </div>
            <div>
              <div className="text-eyebrow">Instagram</div>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-foreground hover:underline">
                @livingartjiujitsu
              </a>
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="reveal space-y-2">
          <input className={input} placeholder="Nome completo" required maxLength={100} value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
          <input className={input} placeholder="Telefone / WhatsApp" required maxLength={20} value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
          <input className={input} type="email" placeholder="E-mail" required maxLength={255} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <select className={`${input} appearance-none cursor-pointer`} value={form.objetivo} onChange={(e) => setForm({ ...form, objetivo: e.target.value })}>
            <option className="bg-background">Adulto</option>
            <option className="bg-background">Kids</option>
            <option className="bg-background">Feminino</option>
            <option className="bg-background">No-Gi</option>
            <option className="bg-background">Defesa Pessoal</option>
            <option className="bg-background">Competição</option>
          </select>
          <textarea className={`${input} resize-none`} rows={3} placeholder="Mensagem (opcional)" maxLength={500} value={form.mensagem} onChange={(e) => setForm({ ...form, mensagem: e.target.value })} />
          <button type="submit" className="mt-8 w-full bg-foreground text-background py-5 text-sm uppercase tracking-[0.25em] hover:bg-bone transition-colors">
            Enviar e agendar aula
          </button>
          <p className="text-[11px] text-muted-foreground mt-3">Ao enviar você será redirecionado ao WhatsApp para confirmar.</p>
        </form>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
function Footer() {
  return (
    <footer className="border-t border-border px-5 md:px-8 py-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 border border-foreground flex items-center justify-center text-[11px] font-display tracking-widest">LA</span>
            <span className="font-display text-xl tracking-[0.18em]">LIVING ART</span>
          </div>
          <p className="mt-5 text-sm text-muted-foreground max-w-sm leading-relaxed">
            Academia premium de Jiu-Jitsu em Joinville/SC. Alto rendimento, defesa pessoal e formação técnica de elite.
          </p>
        </div>
        <div className="md:col-span-3">
          <div className="text-eyebrow">Navegação</div>
          <ul className="mt-5 space-y-3 text-sm">
            {[["Sobre", "#sobre"], ["Professores", "#professores"], ["Modalidades", "#modalidades"], ["Horários", "#horarios"], ["Contato", "#contato"]].map(([l, h]) => (
              <li key={h}><a className="hover:text-foreground text-muted-foreground transition-colors" href={h}>{l}</a></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <div className="text-eyebrow">Visite</div>
          <p className="mt-5 text-sm text-muted-foreground">Rua Gothard Kaesemodel, 641</p>
          <p className="text-sm text-muted-foreground">Anita Garibaldi · Joinville · SC</p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm text-foreground hover:underline">+55 47 99670-7146</a>
          <div className="mt-6 flex gap-3">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-[0.2em] border border-border px-4 py-2.5 hover:border-foreground transition-colors">WhatsApp</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-[0.2em] border border-border px-4 py-2.5 hover:border-foreground transition-colors">Instagram</a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} Living Art Jiu-Jitsu. Todos os direitos reservados.</span>
        <span className="uppercase tracking-[0.25em]">Joinville · SC · Brasil</span>
      </div>
      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Living Art"
        className="fixed bottom-5 right-5 z-50 w-14 h-14 bg-foreground text-background rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.2-.5.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5 4.5.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.2-.6-.4zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.1-1.3c1.4.8 3.1 1.3 4.9 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg>
      </a>
    </footer>
  );
}
