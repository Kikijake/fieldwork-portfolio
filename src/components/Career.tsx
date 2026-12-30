import { experience } from "@/content/experience";
import { LeafMark } from "@/components/ui/Icons";

export function Career() {
  return (
    <section id="career" className="career">
      <div className="career__wash" aria-hidden="true" />
      <div className="shell">
        <header className="career__header">
          <div data-reveal>
            <p className="section-kicker">
              <LeafMark className="section-kicker__mark" />
              Career Path
            </p>
            <h2 className="section-title career__title">A path through product engineering.</h2>
          </div>
          <p className="career__intro" data-reveal>
            I started in transactional business systems and enterprise integrations, then moved into
            product engineering and independent product building. Each step added a new layer of ownership.
          </p>
        </header>

        <ol className="career-list">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="career-item" data-reveal data-reveal-y="24">
              <div className="career-item__meta">
                <span className="career-item__period">{job.period}</span>
              </div>
              <div className="career-item__marker" aria-hidden="true">
                <span>
                  <LeafMark />
                </span>
              </div>
              <div className="career-item__content">
                <h3>{job.company}</h3>
                <p className="career-item__role">{job.role}</p>
                {job.context ? <p className="career-item__context">{job.context}</p> : null}
                <ul>
                  {job.summary.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="career__education" data-reveal>
          <div>
            <p className="career__edu-label">Education</p>
            <p>
              <strong>BSc Computer Science</strong>, University of the People — in progress
            </p>
            <p>
              <strong>BA English</strong>, Dagon University — final year
            </p>
          </div>
          <div>
            <p className="career__edu-label">Also in the CV</p>
            <p>Professional training, languages and the complete project history.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
