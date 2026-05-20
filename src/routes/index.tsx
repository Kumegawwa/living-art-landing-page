import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
// Import das imagens
import logoImg from "@/assets/logo.svg"; 
import heroImg from "@/assets/hero-jiujitsu.jpg";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";
import gallery1 from "@/assets/j.webp";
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
          image: "https://seusite.com.br/logo.svg",
          description: "Academia premium de Jiu-Jitsu em Joinville/SC.",
          telephone: "+5547996707146",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rua Gothard Kaesemodel, 641",
            addressLocality: "Joinville",
            addressRegion: "SC",
            postalCode: "89203-522",
            addressCountry: "BR",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: -26.312386,
            longitude: -48.852331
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
      <Testimonials />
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
        scrolled ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-24 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <img src={logoImg} alt="Living Art Logo" className={`transition-all duration-300 ${scrolled ? "h-10" : "h-12 brightness-0 invert"}`} />
          <span className={`font-display text-lg md:text-xl tracking-[0.18em] ${scrolled ? "text-foreground" : "text-white"}`}>LIVING ART</span>
        </a>
        <nav className="hidden lg:flex items-center gap-9 text-[13px] font-medium">
          {links.map(([l, h]) => (
            <a key={h} href={h} className={`transition-colors uppercase tracking-wider ${scrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"}`}>
              {l}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden md:inline-flex items-center gap-2 px-6 py-3 text-[12px] uppercase tracking-[0.2em] font-bold transition-colors ${scrolled ? "bg-foreground text-background hover:bg-foreground/80" : "bg-white text-black hover:bg-white/90"}`}
        >
          Aula Grátis
        </a>
        <button
          aria-label="Menu"
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`block w-6 h-px transition-transform ${scrolled ? "bg-foreground" : "bg-white"} ${open ? "translate-y-[6px] rotate-45" : ""}`} />
          <span className={`block w-6 h-px transition-opacity ${scrolled ? "bg-foreground" : "bg-white"} ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px transition-transform ${scrolled ? "bg-foreground" : "bg-white"} ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-border">
          <div className="px-5 py-6 flex flex-col gap-4">
            {links.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)} className="font-display text-2xl tracking-wider text-foreground">
                {l}
              </a>
            ))}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 bg-foreground text-background py-4 text-center uppercase tracking-[0.2em] text-sm font-bold"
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
    <section id="top" className="relative min-h-[100svh] flex items-end overflow-hidden bg-black">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Atletas treinando Jiu-Jitsu no Living Art em Joinville"
          width={1920}
          height={1080}
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 pb-16 md:pb-24 pt-32">
        <div className="max-w-5xl">
          <div className="reveal flex items-center gap-3 mb-6">
            <span className="w-10 h-px bg-white/80" />
            <span className="text-sm tracking-widest text-white/90 uppercase font-medium">Anita Garibaldi · Joinville SC</span>
          </div>
          <h1 className="reveal text-display text-[12vw] md:text-[6.5vw] lg:text-[6.5rem] leading-[0.9] text-white">
            Jiu-Jitsu de Alto Rendimento
            <span className="block text-white/70 text-[6vw] md:text-[3.5vw] lg:text-[3.5rem] mt-2">e Defesa Pessoal.</span>
          </h1>
          <p className="reveal mt-8 md:mt-10 max-w-xl text-base md:text-lg text-white/80 leading-relaxed font-light">
            Transforme sua mente e forje seu corpo com quem vive a arte. Estrutura premium, turmas dedicadas e metodologia competitiva adaptada para todos os níveis.
          </p>
          <div className="reveal mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-white text-black px-8 py-4 text-sm uppercase tracking-[0.22em] font-bold hover:bg-gray-200 transition-colors"
            >
              Agendar Aula Grátis
              <span aria-hidden>→</span>
            </a>
          </div>
          <div className="reveal mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/20 max-w-3xl backdrop-blur-sm">
            {[
              ["Estrutura", "Premium"],
              ["Iniciantes", "Bem-vindos"],
              ["Kids · Fem · No-Gi", "Turmas dedicadas"],
              ["Estacionamento", "No local"],
            ].map(([a, b]) => (
              <div key={a} className="bg-black/40 p-4 text-white">
                <div className="text-[10px] tracking-[0.25em] uppercase text-white/60">{a}</div>
                <div className="mt-1 text-sm font-medium">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ MARQUEE ============ */
function Marquee() {
  const items = ["Disciplina", "Técnica", "Performance", "Defesa Pessoal", "Comunidade", "Evolução", "Living Art"];
  const row = [...items, ...items, ...items];
  return (
    <div className="border-b border-border py-6 overflow-hidden bg-background">
      <div className="flex marquee whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="font-display text-2xl md:text-3xl tracking-[0.15em] mx-8 text-muted-foreground/50">
            {t} <span className="mx-8 text-foreground/20">◆</span>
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
        <span className="text-eyebrow text-foreground/80 font-bold tracking-widest uppercase">{eyebrow}</span>
      </div>
      <h2 className="mt-5 text-display text-5xl md:text-7xl text-foreground">{title}</h2>
      {kicker && <p className="mt-6 text-muted-foreground text-base md:text-lg max-w-2xl">{kicker}</p>}
    </div>
  );
}

/* ============ ABOUT ============ */
function About() {
  return (
    <section id="sobre" className="relative py-24 md:py-36 px-5 md:px-8 bg-background">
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
              A <strong className="text-foreground">Living Art Jiu-Jitsu</strong> nasceu da convicção de que o jiu-jitsu é mais do que um esporte —
              é uma forma de viver com disciplina, técnica e propósito. Inaugurada estrategicamente em Joinville, a academia reúne metodologia de alto rendimento e ambiente acolhedor.
            </p>
            <p>
              Nossa proposta é simples e exigente ao mesmo tempo: formar praticantes técnicos, atletas competitivos e pessoas
              transformadas pelo treino. Aqui o iniciante é tratado com o mesmo respeito que o faixa-preta — porque a evolução
              começa no primeiro passo.
            </p>
          </div>
        </div>
        <div className="lg:col-span-5 grid grid-cols-2 gap-4 reveal">
          {[
            ["2026", "Fundação"],
            ["100%", "Técnico"],
            ["4", "Modalidades"],
            ["5d", "Segunda a Sexta"],
          ].map(([n, l]) => (
            <div key={l} className="border border-border bg-card p-6 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="font-display text-5xl md:text-6xl text-foreground">{n}</div>
              <div className="mt-2 text-xs tracking-[0.2em] uppercase text-muted-foreground font-bold">{l}</div>
            </div>
          ))}
          <div className="col-span-2 border border-border bg-card p-6 shadow-sm">
            <div className="text-eyebrow font-bold">Filosofia</div>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Disciplina sem rigidez. Intensidade sem desrespeito. Performance sem perder a humanidade.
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
      bio: "Com profundo histórico na equipe Checkmat e experiência profunda em torneios da IBJJF, une a vivência do alto rendimento competitivo com didática de excelência.",
      tags: ["Checkmat", "IBJJF", "Alto Rendimento"],
    },
    {
      img: coach2,
      name: "Fernando Henrique V P",
      role: "Professor · Técnico",
      bio: "Fundação forjada nos tatames da Checkmat. Foco implacável em fundamentos sólidos, garantindo evolução técnica segura para atletas e praticantes de lifestyle.",
      tags: ["Fundamentos", "No-Gi", "Iniciantes"],
    },
    {
      img: coach3,
      name: "Déborah Helena",
      role: "Faixa Roxa · Feminino & Kids",
      bio: "Especialista em biomecânica defensiva (alavanca contra força). Conduz o projeto feminino e infantil promovendo empoderamento e segurança livre de julgamentos.",
      tags: ["Defesa Pessoal", "Feminino", "Biomecânica"],
    },
  ];
  return (
    <section id="professores" className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-secondary/30">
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
          kicker="Linhagem comprovada e vivência real de competição. A referência técnica por trás da excelência dos nossos alunos."
        />
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {coaches.map((c) => (
            <article key={c.name} className="reveal group relative overflow-hidden border border-border bg-card shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-[3/4] overflow-hidden bg-black">
                <img
                  src={c.img}
                  alt={c.name}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6 z-10">
                  <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/80">{c.role}</div>
                  <h3 className="mt-2 font-display text-3xl tracking-wide text-white">{c.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-muted-foreground leading-relaxed">{c.bio}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span key={t} className="text-[10px] uppercase font-bold tracking-[0.2em] bg-secondary px-3 py-1.5 text-foreground rounded-sm">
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
    ["01", "Defesa pessoal", "Biomecânica e alavanca contra força bruta. Técnicas eficientes para a vida real."],
    ["02", "Condicionamento", "Queima calórica intensa, força funcional e mobilidade construídas no tatame."],
    ["03", "Disciplina mental", "Foco estratégico, paciência e controle emocional forjados sob pressão."],
    ["04", "Autoestima", "Evolução visível no corpo, postura imponente e autoconfiança inabalável."],
    ["05", "Anti-bullying (Kids)", "Para crianças: inteligência emocional para desescalar conflitos e defender seu espaço."],
    ["06", "Comunidade", "A socialização do tatame. Um ambiente blindado contra o estresse moderno."],
  ];
  return (
    <section className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="A Transformação"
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
            <div key={n} className="reveal bg-card p-8 md:p-10 hover:bg-secondary/20 transition-colors group">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl text-muted-foreground/30 tracking-widest">{n}</span>
                <span className="w-10 h-px bg-foreground/20 group-hover:w-16 group-hover:bg-foreground transition-all" />
              </div>
              <h3 className="mt-6 font-display text-2xl md:text-3xl tracking-wide text-foreground">{t}</h3>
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
      title: "Jiu-Jitsu Adulto",
      desc: "Para quem quer evoluir tecnicamente, condicionar o corpo e construir disciplina real.",
      level: "Iniciante → Avançado",
    },
    {
      tag: "KIDS",
      title: "BJJ Kids",
      desc: "Disciplina, coordenação, foco e anti-bullying em um ambiente seguro e didático.",
      level: "Adaptado por idade",
    },
    {
      tag: "FEMININO",
      title: "Turma Feminina",
      desc: "Turma exclusiva liderada por mulher. Foco em defesa pessoal, técnica e força mental.",
      level: "Todos os níveis",
    },
    {
      tag: "NO-GI",
      title: "Submission No-Gi",
      desc: "Sem kimono. Maior agilidade, pegadas dinâmicas e aplicação para o grappling moderno.",
      level: "Intermediário",
    },
  ];
  return (
    <section id="modalidades" className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-secondary/30">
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
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mods.map((m) => (
            <article key={m.tag} className="reveal border border-border bg-card p-8 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
              <div className="absolute -top-4 -right-4 font-display text-[8rem] leading-none text-foreground/[0.02] group-hover:text-foreground/[0.05] transition-colors select-none">
                {m.tag.slice(0, 1)}
              </div>
              <div className="relative">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary">{m.tag}</span>
                <h3 className="mt-4 font-display text-3xl tracking-wide text-foreground">{m.title}</h3>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed min-h-[80px]">{m.desc}</p>
                <div className="mt-6 pt-5 border-t border-border text-xs font-medium">
                  <div className="flex justify-between items-center text-muted-foreground">
                    <span className="uppercase tracking-wider">Nível</span>
                    <span className="text-foreground">{m.level}</span>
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
  if (label.includes("Kids")) return "bg-blue-100 text-blue-800 border-blue-200";
  if (label.includes("Feminino")) return "bg-pink-100 text-pink-800 border-pink-200";
  if (label.includes("No-Gi")) return "bg-gray-200 text-gray-800 border-gray-300";
  return "bg-foreground text-background border-foreground";
}

function Schedule() {
  const [day, setDay] = useState<string>("SEG");
  const days = Object.keys(schedule);
  return (
    <section id="horarios" className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Grade Horária"
          title={
            <>
              Horários.
              <br />
              Sem desculpas.
            </>
          }
          kicker="De segunda a sexta, turmas de manhã, na hora do almoço e à noite. A infraestrutura perfeita para o seu dia a dia executivo."
        />

        {/* Mobile day selector */}
        <div className="mt-12 lg:hidden">
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-5 px-5 no-scrollbar">
            {days.map((d) => (
              <button
                key={d}
                onClick={() => setDay(d)}
                className={`flex-shrink-0 px-6 py-3 font-display text-lg tracking-widest border rounded-sm transition-all ${
                  day === d ? "bg-foreground text-background border-foreground shadow-md" : "bg-card border-border text-muted-foreground"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <div className="mt-6 border border-border rounded-sm overflow-hidden divide-y divide-border bg-card">
            {schedule[day].map((s) => (
              <div key={s.time + s.label} className="flex items-center justify-between p-5">
                <span className="font-display text-2xl tracking-wider text-foreground">{s.time}</span>
                <span className={`text-[10px] font-bold uppercase tracking-[0.1em] border px-3 py-1.5 rounded-sm ${badgeColor(s.label)}`}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop grid */}
        <div className="mt-16 hidden lg:grid grid-cols-5 gap-px bg-border border border-border shadow-sm rounded-sm overflow-hidden">
          {days.map((d) => (
            <div key={d} className="bg-card">
              <div className="p-5 border-b border-border bg-secondary/50">
                <div className="font-display text-2xl tracking-widest text-center">{d}</div>
              </div>
              <div className="divide-y divide-border">
                {schedule[d].map((s) => (
                  <div key={s.time + s.label} className="p-5 hover:bg-secondary/40 transition-colors flex flex-col items-center">
                    <div className="font-display text-2xl tracking-wider text-foreground">{s.time}</div>
                    <div className={`mt-3 inline-block text-[10px] font-bold uppercase tracking-[0.1em] border px-3 py-1 rounded-sm ${badgeColor(s.label)}`}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ STRUCTURE ============ */
function Structure() {
  const features = [
    ["Tatame Premium", "Superfície profissional, manutenção rigorosa e higienização diária."],
    ["Vestiários & Chuveiros", "Infraestrutura completa para você tomar banho antes de voltar ao trabalho (Ideal para turmas do 12:00)."],
    ["Acessibilidade", "Entrada adaptada e banheiros PCD em conformidade com as normas."],
    ["Estacionamento", "Vagas no local e facilidade na rua — chegue, estacione e treine."],
    ["Ponto Estratégico", "Próximo à via gastronômica e shoppings na região sul de Joinville."],
    ["Ambiente Moderno", "Layout minimalista, focado e livre de distrações excessivas."],
  ];
  return (
    <section className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-secondary/30">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Infraestrutura"
            title={
              <>
                Um espaço
                <br />
                à altura.
              </>
            }
            kicker="Rua Gothard Kaesemodel, 641, Anita Garibaldi. Muito mais que um tatame, uma verdadeira instituição de ensino marcial adaptada para o seu conforto."
          />
          {/* iFrame Integrado e Protegido contra Scroll Hijacking */}
          <div className="mt-10 relative w-full h-[300px] border border-border shadow-sm group bg-gray-200">
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/5 group-hover:bg-transparent transition-colors" onPointerDown={(e) => e.currentTarget.style.pointerEvents = 'none'} onMouseLeave={(e) => e.currentTarget.style.pointerEvents = 'auto'}>
                 <span className="bg-foreground text-background px-4 py-2 text-xs font-bold tracking-widest uppercase opacity-100 group-hover:opacity-0 transition-opacity pointer-events-none">Clique para interagir</span>
            </div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3576.435773177815!2d-48.85233152462153!3d-26.312386068412852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94deb056976ce797%3A0xcf95cb0594dbfa27!2sR.%20Gothard%20Kaesemodel%2C%20641%20-%20Anita%20Garibaldi%2C%20Joinville%20-%20SC%2C%2089203-522!5e0!3m2!1spt-BR!2sbr!4v1716301323456!5m2!1spt-BR!2sbr" 
              className="w-full h-full border-0 grayscale group-hover:grayscale-0 transition-all duration-700" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {features.map(([t, d]) => (
            <div key={t} className="reveal bg-card border border-border p-6 shadow-sm">
              <h3 className="font-display text-xl tracking-wide text-foreground">{t}</h3>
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
    <section className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto">
        <SectionHeader eyebrow="Galeria" title={<>O tatame por dentro.</>} />
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[250px]">
          {imgs.map((img, i) => (
            <div key={i} className={`reveal relative overflow-hidden group bg-black rounded-sm ${img.span}`}>
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ SOCIAL PROOF (COMPETIÇÃO) ============ */
function SocialProof() {
  return (
    <section className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-secondary/30 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Alta Performance"
            title={
              <>
                Formando
                <br />
                campeões.
              </>
            }
            kicker="Resultados comprovados contra adversários de alto nível. O método da Living Art testado e validado no cobiçado circuito internacional da IBJJF."
          />
        </div>
        <div className="lg:col-span-7 reveal">
          <article className="relative border border-border p-8 md:p-12 bg-card shadow-md">
            <div className="absolute top-4 right-8 font-display text-[8rem] md:text-[12rem] leading-none text-foreground/[0.03] select-none pointer-events-none">
              IBJJF
            </div>
            <div className="relative z-10">
              <div className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] bg-yellow-100 text-yellow-800 px-3 py-1 rounded-sm mb-4">Destaque de Ouro</div>
              <h3 className="font-display text-4xl md:text-5xl leading-[0.9] text-foreground">
                Enzo Giácomo
                <br />
                Santini Silva
              </h3>
              <p className="mt-4 text-base font-medium text-foreground/80">
                Campeão · Floripa Fall International Open <strong className="text-foreground">IBJJF 2026</strong>
              </p>
              <p className="mt-2 text-sm text-muted-foreground max-w-md">Dominância absoluta na divisão Pluma (64kg), representando a Living Art Jiu-Jitsu no lugar mais alto do pódio.</p>
              <div className="mt-8 grid grid-cols-3 gap-px bg-border max-w-sm rounded-sm overflow-hidden">
                {[
                  ["1°", "Lugar"],
                  ["IBJJF", "Federação"],
                  ["2026", "Conquista"],
                ].map(([a, b]) => (
                  <div key={b} className="bg-background p-4 text-center">
                    <div className="font-display text-3xl text-foreground">{a}</div>
                    <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground mt-1">{b}</div>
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

/* ============ DEPOIMENTOS ============ */
function Testimonials() {
  const testimonials = [
    {
      name: "Mariana S.",
      role: "Mãe de aluno (Kids)",
      time: "Turma Infantil",
      text: "Eu tinha receio de colocar meu filho na arte marcial, mas o ambiente da Living Art é familiar e seguro. Ele melhorou a disciplina na escola e perdeu a timidez absurda. O método anti-bullying focado em postura é fantástico.",
    },
    {
      name: "Camila R.",
      role: "Aluna",
      time: "Turma Feminina",
      text: "Sempre quis aprender defesa pessoal, mas me sentia intimidada em academias tradicionais onde só tem homens enormes. A professora Déborah mudou isso. A didática de alavanca me fez perceber que não preciso de força bruta para me defender.",
    },
    {
      name: "Rafael M.",
      role: "Aluno Adulto",
      time: "Turma das 12:00",
      text: "Eu precisava desestressar da rotina executiva. O jiu-jitsu secou meu corpo absurdamente e o grande diferencial é a infraestrutura: a academia tem vestiários com chuveiro excelente. Eu treino ao meio-dia, tomo banho e volto novo para o escritório.",
    }
  ];
  return (
    <section className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          eyebrow="A Família do Tatame" 
          title={<>Histórias reais.</>} 
          kicker="Mais do que medalhas, construímos resiliência diária. Veja o impacto da nossa metodologia no estilo de vida de alunos comuns." 
        />
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="reveal border border-border p-8 bg-card shadow-sm hover:-translate-y-1 transition-transform flex flex-col justify-between">
               <p className="text-sm text-foreground/80 leading-relaxed italic mb-8">"{t.text}"</p>
               <div className="flex items-center gap-4 pt-6 border-t border-border">
                 <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center font-display text-xl text-foreground/50">{t.name[0]}</div>
                 <div>
                   <div className="font-bold text-sm text-foreground">{t.name}</div>
                   <div className="text-[10px] uppercase font-bold tracking-[0.1em] text-muted-foreground">{t.role} • {t.time}</div>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============ CTA SECTION ============ */
function CTASection() {
  return (
    <section className="relative py-32 md:py-48 px-5 md:px-8 border-t border-border overflow-hidden bg-black">
      <div className="absolute inset-0 opacity-40">
        <img src={heroImg} alt="Fundo CTA" className="w-full h-full object-cover grayscale" />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="reveal text-[11px] font-bold tracking-[0.3em] uppercase text-white/80">Sua primeira vez no tatame</div>
        <h2 className="reveal mt-6 text-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] text-white">
          O primeiro passo
          <br />
          <span className="text-white/60">começa hoje.</span>
        </h2>
        <p className="reveal mt-8 max-w-xl mx-auto text-white/80 text-base md:text-lg font-light">
          Sem burocracia. Sem matrícula automática. Apenas um convite transparente para você pisar no tatame e sentir o diferencial da Living Art.
        </p>
        <div className="reveal mt-12 flex justify-center">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 bg-white text-black px-10 md:px-12 py-5 text-sm md:text-base uppercase tracking-[0.2em] font-bold hover:bg-gray-200 transition-transform hover:scale-105 shadow-xl"
          >
            Agendar Aula Experimental Gratuita
            <span aria-hidden>→</span>
          </a>
        </div>
        <p className="reveal mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
          Vagas limitadas por turma · Confirmação via WhatsApp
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
    const msg = `Olá, equipe Living Art! Conheci o site e gostaria de agendar minha aula experimental gratuita.%0A%0A*Nome:* ${encodeURIComponent(form.nome)}%0A*Telefone:* ${encodeURIComponent(form.telefone)}%0A*Objetivo Principal:* ${encodeURIComponent(form.objetivo)}%0A%0A${form.mensagem ? `*Mensagem:* ${encodeURIComponent(form.mensagem)}` : ""}`;
    window.open(`https://wa.me/5547996707146?text=${msg}`, "_blank");
  };
  const input = "w-full bg-background border border-border focus:border-foreground focus:ring-1 focus:ring-foreground py-4 px-4 outline-none text-foreground text-sm placeholder:text-muted-foreground/60 transition-all rounded-sm shadow-sm";
  
  return (
    <section id="contato" className="relative py-24 md:py-36 px-5 md:px-8 border-t border-border bg-secondary/20">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
        <div>
          <SectionHeader
            eyebrow="Contato"
            title={
              <>
                Fale com a
                <br />
                Living Art.
              </>
            }
            kicker="Reduzimos a fricção a zero. Preencha seus dados ou chame direto no WhatsApp e nossa recepção confirmará sua reserva."
          />
          <div className="reveal mt-12 space-y-8 text-sm">
            
            <div className="flex gap-4">
              <div className="w-10 h-10 border border-border bg-card text-foreground flex items-center justify-center rounded-sm shrink-0">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <div className="font-bold text-foreground">Endereço</div>
                <p className="mt-1 text-muted-foreground">Rua Gothard Kaesemodel, 641</p>
                <p className="text-muted-foreground">Anita Garibaldi · Joinville · SC</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 border border-border bg-card text-foreground flex items-center justify-center rounded-sm shrink-0">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <div>
                <div className="font-bold text-foreground">WhatsApp / Fixo</div>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-1 block text-muted-foreground hover:text-foreground hover:underline transition-colors">
                  +55 47 99670-7146
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 border border-border bg-card text-foreground flex items-center justify-center rounded-sm shrink-0">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </div>
              <div>
                <div className="font-bold text-foreground">Instagram</div>
                <a href="https://instagram.com/livingartjiujitsu" target="_blank" rel="noopener noreferrer" className="mt-1 block text-muted-foreground hover:text-foreground hover:underline transition-colors">
                  @livingartjiujitsu
                </a>
              </div>
            </div>

          </div>
        </div>
        <form onSubmit={onSubmit} className="reveal bg-card border border-border p-8 shadow-md rounded-sm">
          <div className="space-y-4">
            <input className={input} placeholder="Nome completo" required maxLength={100} value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
            <div className="grid grid-cols-2 gap-4">
              <input className={input} placeholder="WhatsApp (com DDD)" required maxLength={20} value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
              <input className={input} type="email" placeholder="E-mail" required maxLength={255} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-foreground uppercase tracking-wider">Qual seu objetivo principal?</label>
              <select className={`${input} appearance-none cursor-pointer font-medium`} value={form.objetivo} onChange={(e) => setForm({ ...form, objetivo: e.target.value })}>
                <option value="Condicionamento">Emagrecimento / Condicionamento</option>
                <option value="Defesa Pessoal Feminina">Defesa Pessoal Feminina</option>
                <option value="Competição / Alto Rendimento">Competição / Alto Rendimento</option>
                <option value="BJJ Kids">Turma Infantil (Kids)</option>
                <option value="Iniciante Adulto">Aprender do Zero (Adulto Iniciante)</option>
                <option value="No-Gi">Treino Sem Kimono (No-Gi)</option>
              </select>
            </div>
            <textarea className={`${input} resize-none`} rows={3} placeholder="Alguma dúvida específica? (Opcional)" maxLength={500} value={form.mensagem} onChange={(e) => setForm({ ...form, mensagem: e.target.value })} />
          </div>
          <button type="submit" className="mt-6 w-full bg-foreground text-background py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-foreground/90 transition-colors shadow-sm rounded-sm">
            Enviar Dados para Recepção
          </button>
          <p className="text-[10px] font-medium text-muted-foreground mt-4 text-center">Para a sua segurança, ao clicar em enviar você será redirecionado ao nosso WhatsApp Oficial para confirmar a reserva.</p>
        </form>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-16 pb-8 px-5 md:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
             <img src={logoImg} alt="Living Art Logo" className="h-10" />
             <span className="font-display text-xl tracking-[0.18em] text-foreground mt-1">LIVING ART</span>
          </div>
          <p className="mt-6 text-sm text-muted-foreground max-w-sm leading-relaxed font-medium">
            Academia de Jiu-Jitsu em Joinville/SC. Disciplina, defesa pessoal, turmas infantis, femininas e foco absoluto em alto rendimento no coração do Anita Garibaldi.
          </p>
        </div>
        <div className="md:col-span-3">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-foreground">Navegação</div>
          <ul className="mt-5 space-y-3 text-sm font-medium">
            {[["Sobre a Escola", "#sobre"], ["O Corpo Docente", "#professores"], ["As Turmas", "#modalidades"], ["Grade Horária", "#horarios"], ["Localização", "#contato"]].map(([l, h]) => (
              <li key={h}><a className="hover:text-foreground text-muted-foreground transition-colors" href={h}>{l}</a></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-foreground">Visite</div>
          <div className="mt-5 text-sm text-muted-foreground font-medium space-y-1">
            <p>Rua Gothard Kaesemodel, 641</p>
            <p>Anita Garibaldi · Joinville · SC</p>
            <p>CEP: 89203-522</p>
          </div>
          <div className="mt-6 flex gap-3">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-[0.2em] border border-border px-4 py-2.5 hover:border-foreground transition-colors bg-card text-foreground">WhatsApp</a>
            <a href="https://instagram.com/livingartjiujitsu" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-[0.2em] border border-border px-4 py-2.5 hover:border-foreground transition-colors bg-card text-foreground">Instagram</a>
          </div>
        </div>
      </div>
      
      {/* Rodapé Inferior: Copyright & Assinatura Kumegawwa */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex-1 flex justify-start">
           <span className="text-xs text-muted-foreground font-medium">© {new Date().getFullYear()} Living Art Jiu-Jitsu. Todos os direitos.</span>
        </div>
        
        {/* === ASSINATURA CENTRALIZADA NO DESKTOP === */}
        <div className="flex-1 flex justify-center">
          <div className="text-[11px] font-sans tracking-wider text-muted-foreground flex items-center justify-center gap-1 select-none">
            <span>Designed by</span>
            <a 
              href="https://www.linkedin.com/in/lucas-kumegawa/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group inline-flex items-center text-muted-foreground transition-all duration-300 hover:text-foreground"
            >
              <span className="text-[16px] text-foreground tracking-normal normal-case transition-all duration-300 group-hover:text-primary" style={{ fontFamily: 'var(--font-oleo)' }}>
                Kumegawwa
              </span>
            </a>
          </div>
        </div>
        
        <div className="flex-1 flex justify-end">
           <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.25em]">Joinville · SC · BR</span>
        </div>
      </div>
      
      {/* Floating WhatsApp Padrão */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar via WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-black text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform border border-white/20"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.2-.5.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5 4.5.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.2-.6-.4zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.1-1.3c1.4.8 3.1 1.3 4.9 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg>
      </a>
    </footer>
  );
}