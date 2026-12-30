import { useScrollReveal } from '../../hooks/useScrollReveal';
import { personalInfo, activities, education } from '../../data/portfolioData';

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="bg-bg">
      <div className="section-container">
        <div ref={ref} className="fade-up">
          <p className="section-label">About Me</p>
          <h2 className="section-title">Who I am</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-4 text-muted text-base leading-relaxed">
            <p>
              I studied CS at{' '}
              <span className="text-accent font-semibold">AUB</span> on a full scholarship and graduated in May 2026.
              I'm now a trainee at{' '}
              <span className="text-text font-semibold">The Digital Hub</span>, UNRWA's developer training program,
              where I'm leading a team of three on a full stack platform.
              I also teach React Native at{' '}
              <span className="text-text font-semibold">Beit Atfal Assomoud</span>.
              In summer 2026 I was a Technology Generalist Intern in Product and R&amp;D at{' '}
              <span className="text-text font-semibold">SiiRA Inc.</span>, where I built the backend for an AI copilot
              and an internal AI tools hub. I also worked on backend and security at{' '}
              <span className="text-text font-semibold">Tawasoul</span>.
            </p>
            <p>
              I got into programming because I wanted to know how things work, not just use apps, but truly understand what's happening underneath.
              That curiosity points squarely at the backend now, at how an API is put together and where its auth quietly falls apart.
              At Tawasoul I reviewed a live Postgres backend, handed the founder a ranked fix list, and then rebuilt the authentication myself.
            </p>
            <p>
              Outside of code, I helped create{' '}
              <span className="text-text font-semibold">SheREADs</span>, a storytelling program for orphan girls
              affected by conflict in South Lebanon. Not everything I build lives on a screen.
            </p>
            <p>Based in Lebanon, happy to work remotely with anyone, anywhere.</p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm py-2.5 px-5">
                GitHub
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm py-2.5 px-5">
                LinkedIn
              </a>
              <a href={`mailto:${personalInfo.email}`} className="btn-primary text-sm py-2.5 px-5">
                Email me
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <div className="card p-5">
              <h3 className="text-xs font-mono text-green uppercase tracking-widest mb-3 font-semibold">Education</h3>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm text-text font-semibold">{education.school}</div>
                  <div className="text-xs text-accent mt-0.5">{education.degree}</div>
                  <div className="text-xs text-muted mt-1.5 leading-relaxed">{education.note}</div>
                </div>
                <span className="font-mono text-xs text-muted whitespace-nowrap flex-shrink-0">{education.period}</span>
              </div>
            </div>

            <div className="card p-5">
              <h3 className="text-xs font-mono text-accent uppercase tracking-widest mb-3 font-semibold">Leadership & Activities</h3>
              <div className="space-y-3">
                {activities.map((act, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    {/\.(png|webp|svg|jpg|jfif)$/.test(act.icon) ? (
                      <img src={act.icon} alt="" className="w-5 h-5 flex-shrink-0 object-contain" />
                    ) : (
                      <span className="text-base flex-shrink-0">{act.icon}</span>
                    )}
                    <div>
                      <div className="text-sm text-text font-semibold">{act.title}</div>
                      <div className="text-xs text-muted mt-0.5 leading-relaxed">{act.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
