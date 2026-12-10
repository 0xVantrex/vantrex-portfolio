import { security } from '../data';
import Reveal from './Reveal';

const Security = () => {
  return (
    <section id="security" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-accent">
          <span className="text-accent/60">~/</span>security
        </p>
        <h2 className="mt-4 text-3xl font-light tracking-tight text-primary sm:text-4xl">
          Security mindset.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary/70">
          {security.intro}
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {security.items.map((item, i) => (
          <Reveal key={item.label} delay={i * 80} className="h-full">
            <article className="glass h-full rounded-3xl p-6 transition-colors duration-150 hover:border-accent/40">
              <p className="font-mono text-sm text-accent">{item.label}</p>
              <p className="mt-3 text-sm leading-relaxed text-primary/70">{item.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Security;
