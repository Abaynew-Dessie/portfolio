import { additionalTools, skillGroups, technologiesExplored } from '../data/skills';

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="relative overflow-hidden border-b border-line bg-bg py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-accent/5 blur-[160px]"
      />

      <div className="container-x relative">
        <div className="max-w-2xl">
          <p className="eyebrow">// Tech Stack</p>
          <h2 className="section-title">
            Technologies I <span className="text-accent">Use</span>.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
            The toolkit I&apos;m building on — from interfaces and layout to APIs, data models,
            and the tools that keep the work organized.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-accent/20 bg-accent/5 p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
              Current Focus
            </p>
            <h3 className="mt-4 text-2xl font-black uppercase tracking-tight text-ink sm:text-3xl">
              Full-stack
              <br />
              Development.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              I combine modern frontend tooling with structured backend logic and relational
              data models to build complete products, from interface to database.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              Build Status
            </p>
            <div>
              <p className="mt-6 text-5xl font-black tracking-tight text-accent sm:text-6xl">
                {technologiesExplored}+
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Technologies explored
              </p>
            </div>
            <p className="mt-8 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted/80">
              Build &middot; Deploy &middot; Scale
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {skillGroups.map((group, groupIndex) => (
            <div key={group.title} className="card p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent">
                  {String(groupIndex + 1).padStart(2, '0')}
                </span>
                <span className="h-px w-8 bg-accent/40" />
                <h3 className="text-lg font-bold tracking-tight text-ink">{group.title}</h3>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-muted">{group.subtitle}</p>

              <ul className="mt-6 space-y-5">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 font-mono text-[10px] font-bold text-accent-soft">
                        {item.short}
                      </span>
                      <span className="text-sm font-medium text-ink">{item.name}</span>
                      <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                        {item.level}
                      </span>
                      <span className="w-9 text-right font-mono text-[10px] text-accent-soft">
                        {item.value}%
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface-2"
                    >
                      <div
                        className="h-full rounded-full bg-accent/70"
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            Additional Tools
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {additionalTools.map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-accent/40 hover:text-accent-soft"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-12 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
          Always learning. Always building.
        </p>
      </div>
    </section>
  );
}
