import { useRef } from 'react';
import ImageWithFallback from './ui/ImageWithFallback';

export default function ProjectRow({ project, index }) {
  const number = String(index + 1).padStart(2, '0');
  const primaryUrl = project.liveUrl || project.githubUrl;
  const reversed = index % 2 === 1;
  const frameRef = useRef(null);
  const glareRef = useRef(null);

  function resetFrame() {
    const frame = frameRef.current;
    if (frame) frame.style.transform = '';
    if (glareRef.current) glareRef.current.style.opacity = '0';
  }

  function handlePointerMove(event) {
    const frame = frameRef.current;
    if (!frame) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = frame.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    frame.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * 4}deg) rotateY(${
      (x - 0.5) * 5
    }deg)`;

    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(420px circle at ${x * 100}% ${
        y * 100
      }%, rgb(59 130 246 / 0.22), transparent 60%)`;
      glareRef.current.style.opacity = '1';
    }
  }

  return (
    <article className="group relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-accent/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Preview */}
        <div className={reversed ? 'lg:order-2' : ''}>
          <div
            className="relative transition-transform duration-500 will-change-transform group-hover:-translate-y-1"
            onMouseMove={handlePointerMove}
            onMouseLeave={resetFrame}
          >
            {/* Ambient glow behind the frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-accent/20 via-accent/5 to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            />

            {/* Gradient border */}
            <div
              ref={frameRef}
              className="relative rounded-2xl bg-gradient-to-br from-line via-line to-line/40 p-px transition-transform duration-300 will-change-transform group-hover:from-accent/60 group-hover:via-accent/20 group-hover:to-accent/40"
            >
              <div className="overflow-hidden rounded-[calc(1rem-1px)] border border-line/60 bg-surface">
                <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
                  <span className="h-2 w-2 rounded-full bg-ink/15 transition-colors duration-300 group-hover:bg-[#ff5f57]/70" />
                  <span className="h-2 w-2 rounded-full bg-ink/15 transition-colors duration-300 group-hover:bg-[#febc2e]/70" />
                  <span className="h-2 w-2 rounded-full bg-ink/15 transition-colors duration-300 group-hover:bg-[#28c840]/70" />
                  <span className="ml-3 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {project.id}
                  </span>
                  {project.liveUrl && (
                    <span className="ml-auto hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-accent sm:flex">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                      </span>
                      Live Project
                    </span>
                  )}
                </div>

                <div
                  className="relative aspect-[16/10] overflow-hidden bg-bg-deep"
                  style={{ aspectRatio: project.imageAspect ?? '16 / 10' }}
                >
                  <ImageWithFallback
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05] ${project.imageFit === 'cover' ? 'object-cover object-top' : 'object-contain'}`}
                    fallback={
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3">
                        <svg
                          aria-hidden="true"
                          className="h-8 w-8 text-accent/60"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.25}
                            d="M4 5.5A1.5 1.5 0 015.5 4h13A1.5 1.5 0 0120 5.5v13a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 014 18.5v-13zM4 8h16"
                          />
                        </svg>
                        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
                          Screenshot coming soon
                        </span>
                      </div>
                    }
                  />

                  {/* Pointer-following glare */}
                  <div
                    ref={glareRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
                  />

                  {/* Depth gradient */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
                  />

                  {/* Sweeping shine */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[300%]"
                  />

                  {/* Corner ticks */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-accent/0 transition-colors duration-500 group-hover:border-accent/70"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-accent/0 transition-colors duration-500 group-hover:border-accent/70"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-accent/0 transition-colors duration-500 group-hover:border-accent/70"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-accent/0 transition-colors duration-500 group-hover:border-accent/70"
                  />

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-4 right-4 inline-flex translate-y-2 items-center gap-2 rounded-full border border-accent/30 bg-black/70 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-accent-soft opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:border-accent/70 focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:outline-none"
                    >
                      Open Demo
                      <span aria-hidden="true">&rarr;</span>
                    </a>
                  ) : (
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-line bg-black/70 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-ink/80 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
                      In Development
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className={reversed ? 'lg:order-1' : ''}>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-accent">{number}</span>
            <span className="h-px w-10 bg-accent/40" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {project.category}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-black tracking-tight text-ink sm:text-3xl">
            {project.title}
          </h3>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            {project.description}
          </p>

          <p className="mt-4 max-w-lg border-l border-accent/30 pl-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-muted/80">
            {project.note}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            {primaryUrl ? (
              <a
                href={primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent-soft focus-visible:outline-none focus-visible:text-accent"
              >
                {project.linkLabel ?? (project.liveUrl ? 'View Project' : 'View Code on GitHub')}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/link:translate-x-1"
                >
                  &rarr;
                </span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70">
                <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
                Demo coming soon
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
