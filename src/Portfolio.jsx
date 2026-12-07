import { useEffect, useRef, useState } from "react";
import {
  MapPin,
  GraduationCap,
  MessageCircle,
  Github,
  Mail,
  Linkedin,
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import {
  CONTACT,
  NAV,
  STATS,
  PROJECTS,
  SERVICES,
  SKILL_GROUPS,
  MARQUEE,
} from "./content";

const YEAR = new Date().getFullYear();

/* ------------------------------------------------------------------ */
/*  Hooks                                                              */
/* ------------------------------------------------------------------ */

function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, reduced, className = "" }) {
  const [ref, visible] = useReveal();
  const shown = reduced || visible;
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(18px)",
        transition: reduced
          ? "none"
          : `opacity .7s ease ${delay}ms, transform .7s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Décor                                                              */
/* ------------------------------------------------------------------ */

function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
      <div className="aurora aurora-c" />
      <div className="noise absolute inset-0 opacity-[0.035]" />
    </div>
  );
}

function Spotlight() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const onMove = (event) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        el.style.setProperty("--x", `${event.clientX}px`);
        el.style.setProperty("--y", `${event.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div ref={ref} className="spotlight" aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

function Nav({ progress }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="mx-auto max-w-6xl">
          <div className="glass flex items-center justify-between rounded-2xl px-4 py-2.5 shadow-[0_18px_50px_-30px_rgba(0,0,0,.9)]">
            <a href="#top" className="flex items-center gap-2.5" aria-label="Retour en haut">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-display text-sm font-semibold text-[var(--amber)]">
                F
              </span>
              <span className="font-display text-sm font-semibold tracking-[0.18em]">
                MK<span className="text-[var(--amber)]">.</span>
              </span>
            </a>

            <nav
              className="hidden items-center gap-7 font-mono text-[11px] uppercase tracking-[0.16em] md:flex"
              aria-label="Navigation principale"
            >
              {NAV.map((item) => (
                <a key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#contact"
                className="btn btn-primary hidden !px-4 !py-2 text-[11px] sm:inline-flex"
              >
                Me contacter <ArrowUpRight size={14} />
              </a>
              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--line)] text-[var(--text)] md:hidden"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {open && (
            <div id="mobile-menu" className="glass mt-2 rounded-2xl p-3 md:hidden">
              <nav className="flex flex-col" aria-label="Navigation mobile">
                {NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--muted)] transition-colors hover:bg-white/5 hover:text-[var(--text)]"
                  >
                    {item.label} <ChevronRight size={14} />
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary mt-2"
                >
                  Me contacter <ArrowUpRight size={14} />
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Titres de section                                                  */
/* ------------------------------------------------------------------ */

function SectionHeading({ index, eyebrow, title, accent, children }) {
  return (
    <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.28em] text-[var(--muted)]">
          <span className="text-[var(--amber)]">{index}</span>
          <span className="h-px w-8 bg-[var(--line-strong)]" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}{" "}
          {accent && (
            <span className="font-serifit font-normal italic text-gradient">
              {accent}
            </span>
          )}
        </h2>
      </div>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Héros                                                              */
/* ------------------------------------------------------------------ */

function Portrait() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[40px] blur-2xl"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(103,232,249,.18), transparent 60%), radial-gradient(circle at 70% 80%, rgba(246,180,76,.2), transparent 60%)",
        }}
      />

      <div className="glass relative rounded-[28px] p-3">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[var(--ink-2)]">
          {!failed ? (
            <img
              src="/photo.jpg"
              alt="Portrait de Fredy"
              className="h-full w-full object-cover"
              onError={() => setFailed(true)}
            />
          ) : (
            <div className="relative h-full w-full">
              <div className="media-grid absolute inset-0 opacity-40" />
              <div className="relative flex h-full flex-col items-center justify-center gap-3">
                <span className="font-serifit text-[7rem] italic leading-none text-gradient">
                  F
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--muted)]">
                  FIG. 01 — Portrait
                </span>
              </div>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 pt-14">
            <div>
              <p className="font-display text-base font-semibold">Fredy</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                Développeur &amp; maker
              </p>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10 text-[var(--amber)] backdrop-blur">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </div>
      </div>

      <div className="float absolute -left-6 top-24 hidden rounded-xl border border-[var(--line)] bg-[rgba(10,15,26,.86)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] shadow-2xl backdrop-blur sm:flex sm:items-center sm:gap-2">
        <span className="dot-live" /> Disponible
      </div>
      <div
        className="float absolute -right-4 bottom-28 hidden rounded-xl border border-[var(--line)] bg-[rgba(10,15,26,.86)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] shadow-2xl backdrop-blur sm:block"
        style={{ animationDelay: "-3.5s" }}
      >
        Yaoundé · CM
      </div>
    </div>
  );
}

function Marquee({ reduced }) {
  const items = reduced ? MARQUEE : [...MARQUEE, ...MARQUEE];
  return (
    <div
      className="marquee relative mt-16 border-y border-[var(--line)] py-4"
      aria-label="Technologies utilisées"
    >
      <div
        className={
          reduced
            ? "flex flex-wrap justify-center gap-x-8 gap-y-2 px-4"
            : "marquee-track"
        }
      >
        {items.map((item, position) => (
          <span
            key={`${item}-${position}`}
            aria-hidden={!reduced && position >= MARQUEE.length}
            className="flex items-center gap-3 whitespace-nowrap px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]"
          >
            <span
              className="h-1 w-1 rounded-full"
              style={{ background: "var(--amber)" }}
            />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function Hero({ reduced }) {
  return (
    <section id="top" className="relative px-4 pb-16 pt-32 sm:px-6 sm:pt-40">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <Reveal reduced={reduced}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--muted)]">
                <span className="dot-live" />
                Disponible pour missions
                <span className="text-[var(--line-strong)]">/</span>
                Yaoundé, CM
              </span>
            </Reveal>

            <Reveal reduced={reduced} delay={80}>
              <h1 className="mt-6 font-display text-[clamp(3.8rem,13vw,8rem)] font-semibold leading-[0.9] tracking-tight">
                Fredy
                <span className="block font-serifit font-normal italic text-gradient">
                  MK
                </span>
              </h1>
            </Reveal>

            <Reveal reduced={reduced} delay={150}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                Je transforme une idée en{" "}
                <span className="text-[var(--text)]">site web</span>, en{" "}
                <span className="text-[var(--text)]">objet connecté</span> ou en{" "}
                <span className="text-[var(--text)]">application</span> — pour
                les particuliers, les commerces, les écoles et les entreprises.
              </p>
            </Reveal>

            <Reveal reduced={reduced} delay={220}>
              <div className="mt-8 flex flex-wrap gap-3">
                {CONTACT.whatsapp && (
                  <a
                    href={CONTACT.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle size={15} /> Devis gratuit sur WhatsApp
                  </a>
                )}
                <a href="#projets" className="btn btn-ghost">
                  Voir mes projets <ArrowRight size={15} />
                </a>
              </div>
            </Reveal>

            <Reveal reduced={reduced} delay={290}>
              <div className="mt-10 grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)]">
                {STATS.map((stat) => (
                  <div key={stat.label} className="bg-[#060910]/80 px-4 py-4">
                    <p className="font-display text-2xl font-semibold text-[var(--text)]">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal reduced={reduced} delay={340}>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-[var(--muted)]">
                <span className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-[var(--amber)]" /> Yaoundé,
                  Cameroun
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap size={13} className="text-[var(--amber)]" />{" "}
                  Licence 2 — Univ. de Yaoundé I
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal reduced={reduced} delay={200}>
            <Portrait />
          </Reveal>
        </div>

        <Marquee reduced={reduced} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */

function Services({ reduced }) {
  return (
    <section
      id="services"
      className="relative scroll-mt-28 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal reduced={reduced}>
          <SectionHeading
            index="01"
            eyebrow="Ce que je fais"
            title="Des services"
            accent="sur mesure"
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} reduced={reduced} delay={index * 70} className="h-full">
                <div className="card group h-full p-6">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--amber)] transition-colors group-hover:border-[rgba(246,180,76,.45)]">
                      <Icon size={20} />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {service.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Projets                                                            */
/* ------------------------------------------------------------------ */

function ProjectMedia({ project }) {
  const [failed, setFailed] = useState(false);
  const Icon = project.icon;

  return (
    <div
      className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--line)]"
      style={{ "--tone-a": project.tone[0], "--tone-b": project.tone[1] }}
    >
      {!failed ? (
        <img
          src={project.screenshot}
          alt={`Aperçu — ${project.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="media-fallback relative h-full w-full">
          <div className="media-grid absolute inset-0" />
          <span className="absolute right-4 top-1 font-display text-6xl font-semibold text-white/10">
            {project.num}
          </span>
          <div className="relative flex h-full flex-col items-center justify-center gap-2">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-white/5 text-[var(--amber)]">
              <Icon size={24} />
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.25em] text-white/45">
              {project.category}
            </span>
          </div>
        </div>
      )}

      <span className="chip absolute left-3 top-3 border-white/15 bg-black/35 text-white/70 backdrop-blur">
        {project.category}
      </span>
    </div>
  );
}

function ProjectCard({ project }) {
  const done = project.status === "Terminé";

  return (
    <article className="card group h-full overflow-hidden">
      <div className="p-3">
        <ProjectMedia project={project} />
      </div>

      <div className="px-5 pb-5">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--muted)]">
            SHEET {project.num}/{String(PROJECTS.length).padStart(2, "0")}
          </span>
          <span className={`status ${done ? "status-done" : "status-wip"}`}>
            {project.status}
          </span>
        </div>

        <h3 className="mt-3 font-display text-lg font-semibold leading-snug">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          {project.desc}
        </p>

        {project.stack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--line)] pt-4">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--amber)] transition-opacity hover:opacity-80"
            >
              <ArrowUpRight size={13} /> Voir le site
            </a>
          )}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted)] transition-colors hover:text-[var(--text)]"
            >
              <Github size={13} /> Code source
            </a>
          ) : (
            !project.live && (
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted)] transition-colors hover:text-[var(--text)]"
              >
                <Github size={13} /> Code sur demande
              </a>
            )
          )}
        </div>
      </div>
    </article>
  );
}

function Projects({ reduced, filter, setFilter }) {
  const filters = ["Tous", "Terminé", "En cours"];
  const visible =
    filter === "Tous"
      ? PROJECTS
      : PROJECTS.filter((project) => project.status === filter);

  return (
    <section
      id="projets"
      className="relative scroll-mt-28 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal reduced={reduced}>
          <SectionHeading
            index="02"
            eyebrow="Réalisations"
            title="Planches de"
            accent="projet"
          >
            <div className="flex gap-2 font-mono text-[11px]">
              {filters.map((item) => {
                const active = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    aria-pressed={active}
                    className={`rounded-full border px-3.5 py-1.5 uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? "border-[var(--amber)] bg-[rgba(246,180,76,.1)] text-[var(--amber)]"
                        : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </SectionHeading>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {visible.map((project, index) => (
            <Reveal
              key={project.num}
              reduced={reduced}
              delay={(index % 2) * 70}
              className="h-full"
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Compétences                                                        */
/* ------------------------------------------------------------------ */

function Skills({ reduced }) {
  return (
    <section
      id="competences"
      className="relative scroll-mt-28 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal reduced={reduced}>
          <SectionHeading
            index="03"
            eyebrow="Boîte à outils"
            title="Ma"
            accent="nomenclature"
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} reduced={reduced} delay={index * 60} className="h-full">
                <div className="card h-full p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--amber)]">
                      <Icon size={17} />
                    </span>
                    <h3 className="font-display text-base font-semibold">
                      {group.title}
                    </h3>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact                                                            */
/* ------------------------------------------------------------------ */

function ContactRow({ href, icon: Icon, label, value }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="group flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 transition-colors hover:border-[rgba(246,180,76,.4)] hover:bg-[var(--surface-strong)]"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--line)] text-[var(--amber)]">
        <Icon size={16} />
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
          {label}
        </span>
        <span className="block truncate text-sm text-[var(--text)]">{value}</span>
      </span>
      <ArrowUpRight
        size={15}
        className="ml-auto shrink-0 text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--amber)]"
      />
    </a>
  );
}

function Contact({ reduced }) {
  return (
    <section
      id="contact"
      className="relative scroll-mt-28 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal reduced={reduced}>
          <div
            className="relative overflow-hidden rounded-[28px] border border-[var(--line)] p-7 sm:p-12"
            style={{
              background:
                "linear-gradient(160deg, rgba(246,180,76,.09), rgba(103,232,249,.05) 42%, rgba(255,255,255,.02))",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
              style={{ background: "rgba(103,232,249,.18)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full blur-3xl"
              style={{ background: "rgba(246,180,76,.16)" }}
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-[var(--amber)]">
                  Parlons de votre projet
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Une idée en tête ?
                  <span className="block font-serifit font-normal italic text-gradient">
                    Donnons-lui vie.
                  </span>
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--muted)]">
                  Devis gratuit pour un site web, un montage électronique ou une
                  application. Ouvert aussi aux stages, missions et
                  collaborations.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {CONTACT.whatsapp && (
                    <a
                      href={CONTACT.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                    >
                      <MessageCircle size={15} /> Écrire sur WhatsApp
                    </a>
                  )}
                  {CONTACT.email && (
                    <a href={`mailto:${CONTACT.email}`} className="btn btn-ghost">
                      <Mail size={15} /> Envoyer un e-mail
                    </a>
                  )}
                </div>
              </div>

              <div className="grid gap-2.5">
                {CONTACT.whatsapp && (
                  <ContactRow
                    href={CONTACT.whatsapp}
                    icon={MessageCircle}
                    label="WhatsApp"
                    value="+237 692 336 140"
                  />
                )}
                {CONTACT.email && (
                  <ContactRow
                    href={`mailto:${CONTACT.email}`}
                    icon={Mail}
                    label="E-mail"
                    value={CONTACT.email}
                  />
                )}
                {CONTACT.github && (
                  <ContactRow
                    href={CONTACT.github}
                    icon={Github}
                    label="GitHub"
                    value="@miafokengnefredy-lang"
                  />
                )}
                {CONTACT.linkedin && (
                  <ContactRow
                    href={CONTACT.linkedin}
                    icon={Linkedin}
                    label="LinkedIn"
                    value="https://www.linkedin.com/in/fredy-miafo-kengne-60933a37a/"
                  />
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Pied de page                                                       */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="relative border-t border-[var(--line)] px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
          © {YEAR} Fredy (MK) — Conçu &amp; codé à Yaoundé
        </p>
        <div className="flex items-center gap-5">
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:text-[var(--amber)]"
          >
            <ArrowUp size={13} /> Retour en haut
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState("Tous");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const element = document.documentElement;
      const max = element.scrollHeight - element.clientHeight;
      setProgress(max > 0 ? (element.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--ink)] font-sans text-[var(--text)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-[var(--amber)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-black"
      >
        Aller au contenu
      </a>

      <Backdrop />
      <Spotlight />
      <Nav progress={progress} />

      <main id="main" className="relative z-10">
        <Hero reduced={reduced} />
        <Services reduced={reduced} />
        <Projects reduced={reduced} filter={filter} setFilter={setFilter} />
        <Skills reduced={reduced} />
        <Contact reduced={reduced} />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
