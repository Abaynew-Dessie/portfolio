import { useRef } from 'react';
import { site } from '../data/site';
import { technologiesExplored } from '../data/skills';
import ImageWithFallback from './ui/ImageWithFallback';

const stats = [
  { value: '4th', label: 'Year of study' },
  { value: '6+', label: 'Projects built' },
  { value: `${technologiesExplored}+`, label: 'Technologies used' },
];

export default function Hero() {
  const portraitRef = useRef(null);

  function resetPortrait() {
    if (portraitRef.current) portraitRef.current.style.transform = '';
  }

  function tiltPortrait(event) {
    const el = portraitRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`;
  }

  return (
    <section
      id="home"
      className="theme-dark relative overflow-hidden border-b border-line bg-bg-deep py-24 pt-28 sm:py-28 sm:pt-36"
    >
      {/* Moving background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-grid-pan absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

        <div className="animate-drift absolute -right-32 top-0 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[150px]" />
        <div className="animate-drift-alt absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-accent/8 blur-[150px]" />
        <div className="animate-drift absolute left-1/3 top-1/2 h-[280px] w-[280px] rounded-full bg-accent/5 blur-[110px] [animation-delay:-8s]" />

        <div className="animate-scan-x absolute left-0 top-1/3 h-px w-1/3 bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
        <div className="animate-scan-x absolute bottom-1/4 left-0 h-px w-1/4 bg-gradient-to-r from-transparent via-accent/30 to-transparent [animation-delay:-4.5s]" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[46%] top-[30%] hidden h-px w-[260px] bg-accent/50 glow-line lg:block"
      />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/5 px-4 py-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent-soft">
              {site.availability}
            </span>
          </span>

          <p className="eyebrow mt-8">Hello, I&apos;m</p>

          <h1 className="mt-3 text-[2.75rem] font-black uppercase leading-[0.92] tracking-[-0.03em] text-ink sm:text-[4rem] lg:text-[5rem]">
            {site.name}
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-4 text-base font-bold uppercase tracking-[0.12em] text-accent-soft sm:text-xl">
            {site.role}
          </p>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {site.pitch}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn-ghost">
              Let&apos;s Talk
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-soft"
            >
              GitHub
              <span aria-hidden="true">&nearr;</span>
            </a>
            {site.resumeUrl && (
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-soft"
              >
                Download CV
                <span aria-hidden="true">&darr;</span>
              </a>
            )}
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-2xl font-black text-ink sm:text-3xl">{stat.value}</span>
                  <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:text-[10px]">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div
            className="group relative mx-auto w-64 sm:w-80 lg:w-full lg:max-w-sm"
            onMouseMove={tiltPortrait}
            onMouseLeave={resetPortrait}
          >
            {/* Rotating light beam behind the photo */}
            <div
              aria-hidden="true"
              className="animate-spin-slow absolute -inset-8 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(59,130,246,0.45)_55deg,transparent_150deg,transparent_360deg)] opacity-60 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="animate-drift absolute inset-0 rounded-full bg-accent/10 blur-2xl"
            />

            {/* Rotating dashed rings */}
            <div
              aria-hidden="true"
              className="animate-spin-slow absolute -inset-3 rounded-full border border-dashed border-accent/25"
            />
            <div
              aria-hidden="true"
              className="animate-spin-slow-reverse absolute -inset-6 rounded-full border border-dotted border-accent/15"
            />

            {/* Orbiting dots */}
            <div aria-hidden="true" className="animate-spin-slow absolute -inset-3">
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_rgba(59,130,246,0.9)]" />
            </div>
            <div aria-hidden="true" className="animate-spin-slow-reverse absolute -inset-6">
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-soft/80 shadow-[0_0_10px_rgba(143,188,255,0.8)]" />
            </div>

            <div
              ref={portraitRef}
              className="relative aspect-square overflow-hidden rounded-full border border-accent/40 bg-surface transition-transform duration-300 will-change-transform group-hover:border-accent/70"
            >
              <ImageWithFallback
                src="/images/profile-photo.jpg"
                alt={site.name}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                fallback={
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center">
                    <span className="text-5xl font-black text-accent">AD</span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                      Add profile photo
                    </span>
                  </div>
                }
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-accent/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </div>

            {/* Floating tech chips */}
            <span className="animate-float-y absolute -left-4 top-6 hidden rounded-full border border-line bg-surface/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-accent-soft backdrop-blur-md sm:block">
              React
            </span>
            <span className="animate-float-y absolute -right-2 top-1/3 hidden rounded-full border border-line bg-surface/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-accent-soft backdrop-blur-md [animation-delay:-2s] sm:block">
              Node.js
            </span>
            <span className="animate-float-y absolute -left-6 bottom-10 hidden rounded-full border border-line bg-surface/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-accent-soft backdrop-blur-md [animation-delay:-4s] sm:block">
              Tailwind
            </span>

            <span
              aria-hidden="true"
              className="absolute -left-6 top-10 hidden -rotate-90 font-mono text-[9px] uppercase tracking-[0.3em] text-muted lg:block"
            >
              // Full Stack
            </span>
            <span
              aria-hidden="true"
              className="absolute -right-8 bottom-14 hidden -rotate-90 font-mono text-[9px] uppercase tracking-[0.3em] text-muted lg:block"
            >
              // Problem Solver
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
