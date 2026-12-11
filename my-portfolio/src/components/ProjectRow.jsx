import ImageWithFallback from './ui/ImageWithFallback';

export default function ProjectRow({ project, index }) {
  const number = String(index + 1).padStart(2, '0');
  const primaryUrl = project.liveUrl || project.githubUrl;
  const reversed = index % 2 === 1;

  return (
    <article className="group relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-accent/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Preview */}
        <div className={reversed ? 'lg:order-2' : ''}>
          <div className="overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 group-hover:border-accent/40">
            <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-ink/15" />
              <span className="h-2 w-2 rounded-full bg-ink/15" />
              <span className="h-2 w-2 rounded-full bg-ink/15" />
              <span className="ml-3 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {project.id}
              </span>
              {project.liveUrl && (
                <span className="ml-auto hidden font-mono text-[9px] uppercase tracking-[0.18em] text-accent sm:block">
                  Live Project
                </span>
              )}
            </div>

            <div className="relative aspect-[16/10] overflow-hidden bg-bg-deep">
              <ImageWithFallback
                src={project.image}
                alt={`${project.title} preview`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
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

              {project.liveUrl && (
                <span className="absolute bottom-4 right-4 rounded-full border border-accent/30 bg-black/70 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-accent-soft opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  Open Demo
                </span>
              )}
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
                View Project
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
