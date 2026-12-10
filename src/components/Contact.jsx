import { FiArrowUpRight, FiGithub, FiMail } from 'react-icons/fi';
import { profile } from '../data';
import Reveal from './Reveal';

const Contact = () => {
  const year = new Date().getFullYear();
  const showLinkedIn = profile.linkedin && profile.linkedin !== 'TODO';

  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-accent">
          <span className="text-accent/60">~/</span>contact
        </p>
        <h2 className="mt-4 max-w-2xl text-3xl font-light tracking-tight text-primary sm:text-5xl">
          Let&apos;s build something solid.
        </h2>
      </Reveal>

      <Reveal delay={100}>
        <div className="glass mt-10 rounded-3xl p-6 transition-colors duration-150 hover:border-accent/40 sm:p-8">
          <p className="max-w-2xl text-base leading-relaxed text-primary/70">
            Open to full-stack roles and serious projects. If it needs to ship and hold up, I&apos;m interested.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-primary transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Send an email"
            >
              <FiMail className="h-4 w-4" aria-hidden="true" />
              <span>{profile.email}</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-primary transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Visit GitHub profile"
            >
              <FiGithub className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <FiArrowUpRight className="h-4 w-4 text-primary/50" aria-hidden="true" />
            </a>
            {showLinkedIn && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-primary transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Visit LinkedIn profile"
              >
                <span>LinkedIn</span>
                <FiArrowUpRight className="h-4 w-4 text-primary/50" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </Reveal>

      <footer className="mt-10 border-t border-white/10 pt-6">
        <p className="font-mono text-xs text-primary/45">
          &copy; {year} {profile.displayName}
        </p>
      </footer>
    </section>
  );
};

export default Contact;
