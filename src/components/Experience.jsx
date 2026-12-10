import { experience } from '../data';
import Reveal from './Reveal';

const Experience = () => {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-accent">
          <span className="text-accent/60">~/</span>experience
        </p>
        <h2 className="mt-4 text-3xl font-light tracking-tight text-primary sm:text-4xl">
          Where I&apos;ve worked.
        </h2>
      </Reveal>

      <div className="mt-10 space-y-5">
        {experience.map((item, i) => (
          <Reveal key={`${item.role}-${item.org}`} delay={i * 80}>
            <article className="glass rounded-3xl p-6 transition-colors duration-150 hover:border-accent/40 sm:p-7">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-primary">{item.role}</h3>
                  <p className="mt-1 text-sm text-primary/70">{item.org}</p>
                </div>
                <p className="font-mono text-sm text-primary/50">{item.period}</p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-primary/70">{item.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Experience;
