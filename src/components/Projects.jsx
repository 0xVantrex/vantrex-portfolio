import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { projects } from '../data';
import Reveal from './Reveal';

const Projects = () => {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-accent">
          <span className="text-accent/60">~/</span>projects
        </p>
        <h2 className="mt-4 text-3xl font-light tracking-tight text-primary sm:text-4xl">
          Selected work.
        </h2>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 80} className="h-full">
            <article className="glass group flex h-full flex-col rounded-3xl p-6 transition-colors duration-150 hover:border-accent/40 sm:p-8">
              <p className="font-mono text-xs tracking-wide text-accent">{project.tag}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-primary">
                {project.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-primary/70">{project.desc}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-primary/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(project.live || project.repo) && (
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-primary transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      aria-label={`View live site for ${project.name}`}
                    >
                      Live
                      <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-primary transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      aria-label={`View source code for ${project.name}`}
                    >
                      Code
                      <FiGithub className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Projects;
