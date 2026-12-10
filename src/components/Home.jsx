import { FiArrowUpRight } from 'react-icons/fi';
import { profile, projects } from '../data';

const codeLines = [
  { text: 'const verify = (req, res, next) => {', color: 'text-accent' },
  { text: '  const token = req.headers.authorization;', color: 'text-primary/70' },
  { text: '  if (!token) return res.sendStatus(401);', color: 'text-cyan' },
  { text: '', color: 'text-primary/70' },
  { text: '  try {', color: 'text-accent' },
  { text: '    const user = jwt.verify(token, SECRET);', color: 'text-primary/70' },
  { text: '    req.user = user;', color: 'text-primary/70' },
  { text: '    next();', color: 'text-cyan' },
  { text: '  } catch {', color: 'text-accent' },
  { text: '    return res.sendStatus(403);', color: 'text-cyan' },
];

const Home = () => {
  const featured = projects.find((p) => p.live) || projects[0];
  const current = projects[0];

  return (
    <section id="home" className="relative min-h-screen overflow-hidden px-6 pt-32 pb-16">
      <div className="relative mx-auto flex w-full max-w-6xl items-center lg:min-h-[calc(100vh-10rem)]">
        <div className="relative z-20 max-w-2xl lg:max-w-[520px] xl:max-w-[560px]">
          <p className="fade-up fade-up-d1 font-mono text-sm text-accent sm:text-base">
            <span className="text-accent/70">&gt;</span> {profile.handle}
          </p>
          <p className="fade-up fade-up-d2 mt-5 font-mono text-sm text-primary/60 sm:text-base">
            Hi, I&apos;m {profile.displayName}.
          </p>

          <h1 className="fade-up fade-up-d3 mt-4 text-5xl font-light leading-[1.05] tracking-tight text-primary md:text-6xl xl:text-7xl">
            <span className="block">{profile.headline[0]}</span>
            <span className="block">
              <span className="text-accent">{profile.headline[1]}</span>{' '}
              <span>{profile.headline[2]}</span>
            </span>
          </h1>

          <p className="fade-up fade-up-d4 mt-6 max-w-xl text-base leading-relaxed text-primary/70 lg:text-lg">
            {profile.subline}
          </p>

          <div className="fade-up fade-up-d5 mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-secondary transition-colors duration-150 hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-primary transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Laptop + cards (desktop: anchored right, cards positioned relative to laptop wrapper) */}
        <div className="relative z-0 mx-auto mt-12 w-full max-w-[92vw] lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-[48%] lg:max-w-none lg:-translate-y-1/2 xl:w-[52%]">
          <div className="float-laptop" style={{ transform: 'perspective(1200px) rotateY(-12deg) rotateX(4deg)' }}>
            <div className="rounded-t-[1.25rem] border border-white/15 bg-[#0b0f0d] p-3 shadow-[0_0_80px_rgba(0,255,156,0.12)]">
              <div className="mb-3 flex items-center gap-2 px-2">
                <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary/25" />
                <span className="ml-3 font-mono text-[11px] text-primary/35">auth.middleware.js</span>
              </div>
              <div className="min-h-[280px] rounded-lg border border-white/10 bg-[#080b0a] px-4 py-4 font-mono text-[11px] leading-6 sm:min-h-[340px] sm:px-5 sm:text-xs">
                {codeLines.map((line, i) => (
                  <p
                    key={`${i}-${line.text}`}
                    className={`type-line ${line.color}`}
                    style={{ animationDelay: `${0.25 + i * 0.18}s` }}
                  >
                    {line.text || '\u00A0'}
                  </p>
                ))}
                <p className="type-line text-accent" style={{ animationDelay: `${0.25 + codeLines.length * 0.18}s` }}>
                  <span className="cursor-blink inline-block">_</span>
                </p>
              </div>
            </div>
            <div className="mx-auto h-4 w-[94%] rounded-b-2xl border-x border-b border-white/10 bg-[#0f1412]" />
            <div className="mx-auto h-2 w-[34%] rounded-b-xl bg-[#151a18]" />
          </div>

          {/* Mobile cards: single column below laptop */}
          <div className="mt-6 grid gap-4 lg:hidden">
            <div className="glass p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent/80">Featured project</p>
              <h3 className="mt-3 text-lg font-semibold text-primary">{featured.name}</h3>
              <p className="mt-1 font-mono text-xs text-primary/55">{featured.tag}</p>
              {featured.live && (
                <a
                  href={featured.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs text-primary transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label={`Open ${featured.name} live site`}
                >
                  Visit
                  <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="glass max-w-md p-5 font-mono text-sm">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary/25" />
                <span className="ml-2 text-xs text-primary/40">terminal</span>
              </div>
              <div className="space-y-2 text-primary/80">
                <p><span className="text-accent">$</span> whoami</p>
                <p className="pl-4 text-primary/60">full-stack engineer</p>
                <p><span className="text-accent">$</span> cat focus.txt</p>
                <p className="pl-4 text-primary/60">
                  secure web apps<span className="ml-1 inline-block cursor-blink text-accent">_</span>
                </p>
              </div>
            </div>

            <div className="glass p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-primary/45">currently building</p>
              <p className="mt-2 text-sm font-medium text-primary">{current.name}</p>
              <p className="mt-1 font-mono text-xs text-accent/80">shipping &amp; hardening</p>
            </div>
          </div>

          {/* Desktop cards: positioned relative to the laptop wrapper */}
          <div className="glass float-card-a absolute -top-8 right-0 z-20 hidden w-[250px] p-5 lg:block xl:-top-10 xl:w-[260px]">
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent/80">Featured project</p>
            <h3 className="mt-3 text-lg font-semibold text-primary">{featured.name}</h3>
            <p className="mt-1 font-mono text-xs text-primary/55">{featured.tag}</p>
            {featured.live && (
              <a
                href={featured.live}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs text-primary transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={`Open ${featured.name} live site`}
              >
                Visit
                <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="glass float-card-b absolute -bottom-8 left-[8%] z-20 hidden w-[290px] p-5 font-mono text-sm lg:block xl:w-[320px]">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary/25" />
              <span className="ml-2 text-xs text-primary/40">terminal</span>
            </div>
            <div className="space-y-2 text-primary/80">
              <p><span className="text-accent">$</span> whoami</p>
              <p className="pl-4 text-primary/60">full-stack engineer</p>
              <p><span className="text-accent">$</span> cat focus.txt</p>
              <p className="pl-4 text-primary/60">
                secure web apps<span className="ml-1 inline-block cursor-blink text-accent">_</span>
              </p>
            </div>
          </div>

          <div className="glass float-card-c absolute -bottom-4 right-2 z-20 hidden w-[220px] p-4 xl:block">
            <p className="font-mono text-[11px] uppercase tracking-wider text-primary/45">currently building</p>
            <p className="mt-2 text-sm font-medium text-primary">{current.name}</p>
            <p className="mt-1 font-mono text-xs text-accent/80">shipping &amp; hardening</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
