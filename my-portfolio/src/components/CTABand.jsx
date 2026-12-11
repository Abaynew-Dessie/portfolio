export default function CTABand() {
  return (
    <section className="border-b border-line bg-bg-deep py-16 sm:py-20">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-black uppercase tracking-tight text-ink sm:text-2xl">
              Have an idea in mind?
            </h2>
            <p className="mt-2 text-sm text-muted">
              Let&apos;s build something meaningful together.
            </p>
          </div>
          <a href="#contact" className="btn btn-ghost">
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
