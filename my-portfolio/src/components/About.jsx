import { site } from '../data/site';

const facts = [
  { label: 'Based in', value: site.location },
  { label: 'Studying at', value: site.university },
  { label: 'Focus', value: 'Full-stack web development' },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-b border-line bg-bg-deep py-20 sm:py-28">
      <div className="container-x relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">// About Me</p>
          <h2 className="section-title">
            Building with <span className="text-accent">purpose</span>.
          </h2>
        </div>

        <div className="lg:col-span-7">
          <div className="space-y-5 text-sm leading-relaxed text-muted sm:text-base">
            <p>
              I&apos;m a Software Engineering student at {site.university}, focused on full-stack
              web development and software architecture.
            </p>
            <p>
              I enjoy turning ideas into working applications, understanding how systems behave
              behind the scenes, and learning to design software that stays organized, reliable,
              and maintainable as it grows.
            </p>
            <p className="border-l border-accent/30 pl-4 text-ink">
              My goal is to become a capable software engineer who builds useful solutions to
              real-world problems and keeps improving through hands-on work.
            </p>
          </div>

          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-xl border border-line bg-surface p-4">
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-sm font-semibold text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
