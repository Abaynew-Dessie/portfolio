import { site } from '../data/site';
import { technologiesExplored } from '../data/skills';
import ImageWithFallback from './ui/ImageWithFallback';

const stats = [
  { value: '3rd', label: 'Year of study' },
  { value: '2+', label: 'Projects built' },
  { value: `${technologiesExplored}+`, label: 'Technologies used' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="theme-dark relative overflow-hidden border-b border-line bg-bg-deep py-24 pt-28 sm:py-28 sm:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-accent/5 blur-[150px]"
      />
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
          <div className="relative mx-auto w-64 sm:w-80 lg:w-full lg:max-w-sm">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-dashed border-accent/25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-accent/10 blur-2xl"
            />
            <div className="relative aspect-square overflow-hidden rounded-full border border-accent/40 bg-surface glow-soft">
              <ImageWithFallback
                src="/images/profile-photo.jpg"
                alt={site.name}
                className="h-full w-full object-cover"
                fallback={
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center">
                    <span className="text-5xl font-black text-accent">AD</span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                      Add profile photo
                    </span>
                  </div>
                }
              />
            </div>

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
