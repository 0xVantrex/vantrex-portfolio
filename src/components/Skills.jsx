import { stack } from '../data';
import Reveal from './Reveal';

const Skills = () => {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-accent">
          <span className="text-accent/60">~/</span>stack
        </p>
        <h2 className="mt-4 text-3xl font-light tracking-tight text-primary sm:text-4xl">
          Tools I build with.
        </h2>
      </Reveal>

      <div className="mt-10 flex flex-wrap gap-3">
        {stack.map((item, i) => (
          <Reveal key={item} delay={i * 40}>
            <span className="glass inline-flex items-center rounded-full px-4 py-2 text-sm text-primary/85 transition-colors duration-150 hover:border-accent/40">
              {item}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Skills;
