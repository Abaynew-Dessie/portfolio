import { projects } from '../data/projects';
import ProjectRow from './ProjectRow';

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden border-b border-line bg-bg py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 h-[420px] w-[420px] rounded-full bg-accent/5 blur-[160px]"
      />

      <div className="container-x relative">
        <div className="max-w-2xl">
          <p className="eyebrow">// Our Work</p>
          <h2 className="section-title">
            Featured <span className="text-accent">Projects</span>.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
            A selection of applications I&apos;m building to explore full-stack development,
            structured backend logic, and real user workflows.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-16 sm:gap-20">
          {projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
