import { site } from '../data/site';

const icons = {
  mail: 'M3 7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9a2.5 2.5 0 01-2.5 2.5h-13A2.5 2.5 0 013 16.5v-9zM3.5 7l8.5 6 8.5-6',
  phone:
    'M4 5.5C4 4.7 4.7 4 5.5 4h2c.7 0 1.3.5 1.5 1.2l.6 2.4c.1.6-.1 1.2-.6 1.5l-1.2.9a11 11 0 005.2 5.2l.9-1.2c.4-.5 1-.7 1.5-.6l2.4.6c.7.2 1.2.8 1.2 1.5v2c0 .8-.7 1.5-1.5 1.5A15.5 15.5 0 014 5.5z',
  telegram: 'M21 4L3 11l5 2 2 6 3-4 5 3 3-14z',
  github:
    'M9 19c-4 1.2-4-2.2-6-2.7m12 5.2v-3.3c0-1 .1-1.4-.5-2 2.3-.3 4.5-1.1 4.5-5a3.9 3.9 0 00-1.1-2.7 3.6 3.6 0 00-.1-2.7s-.9-.3-2.9 1.1a10 10 0 00-5.2 0C7.7 3.6 6.8 3.9 6.8 3.9a3.6 3.6 0 00-.1 2.7A3.9 3.9 0 005.6 9.3c0 3.9 2.2 4.7 4.5 5-.6.6-.5 1-.5 2v3.3',
  linkedin:
    'M7 10v7M7 7v.01M11 17v-4a2 2 0 014 0v4M11 10v7',
};

const githubHandle = site.github.replace(/\/+$/, '').split('/').pop();

const methods = [
  site.email && {
    key: 'email',
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    icon: 'mail',
  },
  site.phone && {
    key: 'phone',
    label: 'Phone',
    value: site.phone,
    href: `tel:${site.phone.replace(/[^\d+]/g, '')}`,
    icon: 'phone',
  },
  site.telegram && {
    key: 'telegram',
    label: 'Telegram',
    value: site.telegram.replace(/^.*\//, '@'),
    href: site.telegram.startsWith('http')
      ? site.telegram
      : `https://t.me/${site.telegram.replace(/^@/, '')}`,
    icon: 'telegram',
  },
  site.linkedin && {
    key: 'linkedin',
    label: 'LinkedIn',
    value: 'Professional profile',
    href: site.linkedin,
    icon: 'linkedin',
  },
  {
    key: 'github',
    label: 'GitHub',
    value: githubHandle,
    href: site.github,
    icon: 'github',
  },
].filter(Boolean);

const meta = [
  { label: 'Based in', value: site.location },
  { label: 'Response', value: site.responseTime },
  { label: 'Open to', value: site.openTo },
];

const isExternal = (href) => href.startsWith('http');

function Icon({ name }) {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      viewBox="0 0 24 24"
    >
      <path d={icons[name]} />
    </svg>
  );
}

export default function Contact() {
  const primaryHref = site.email ? `mailto:${site.email}` : site.github;
  const primaryExternal = isExternal(primaryHref);
  const socials = methods.filter((method) => isExternal(method.href));

  return (
    <section id="contact" className="relative overflow-hidden bg-bg-deep py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-accent/5 blur-[160px]"
      />

      <div className="container-x relative">
        <div className="max-w-2xl">
          <p className="eyebrow">// Contact</p>
          <h2 className="section-title">
            Let&apos;s <span className="text-accent">Talk</span>.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
            Have an idea, a project, or just want to connect? I&apos;d be glad to hear from you.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-5">
          <div className="relative overflow-hidden rounded-3xl border border-accent/20 bg-surface p-7 sm:p-10 lg:col-span-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
            />

            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-3.5 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent-soft">
                Available for work
              </span>
            </span>

            <h3 className="mt-6 text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-4xl">
              Let&apos;s Build
              <br />
              <span className="text-accent">Something Great.</span>
            </h3>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              Whether you&apos;re looking for a developer to join your team or simply want to
              discuss an idea, my inbox is always open.
            </p>

            <a
              href={primaryHref}
              {...(primaryExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="btn btn-primary mt-8"
            >
              Start a Conversation
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-7 sm:p-8 lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              Contact Details
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Choose your preferred way to reach me.
            </p>

            <ul className="mt-6 space-y-2">
              {methods.map((method) => (
                <li key={method.key}>
                  <a
                    href={method.href}
                    {...(isExternal(method.href)
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="group/row flex items-center gap-3 rounded-xl border border-transparent px-2 py-2.5 transition-colors hover:border-line hover:bg-surface-2 focus-visible:outline-none focus-visible:border-accent/50"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-bg text-accent-soft transition-colors group-hover/row:border-accent/40">
                      <Icon name={method.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                        {method.label}
                      </span>
                      <span className="block truncate text-sm text-ink">{method.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          {meta.map((item) => (
            <div key={item.label} className="rounded-xl border border-line bg-surface p-4">
              <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                {item.label}
              </dt>
              <dd className="mt-2 text-sm font-semibold text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Find me around the web
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/40 hover:text-accent-soft focus-visible:outline-none focus-visible:border-accent/60"
              >
                <Icon name={social.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
