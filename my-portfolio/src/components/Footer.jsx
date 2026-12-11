import { site } from '../data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg">
      <div className="container-x flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            Thanks for stopping by
          </p>
          <p className="mt-2 text-sm text-muted">
            &copy; {year} {site.name}. Designed &amp; built with care.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-soft"
          >
            GitHub
          </a>
          <span aria-hidden="true" className="h-3 w-px bg-line" />
          <a
            href="#home"
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-soft"
          >
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
