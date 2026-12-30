import { processSteps } from "@/content/approach";
import { ProcessDaylight } from "@/components/ProcessDaylight";
import { LeafMark } from "@/components/ui/Icons";

export function HowIWork() {
  return (
    <section id="approach" className="approach">
      <div className="approach__wash" aria-hidden="true" />
      <div className="shell">
        <header className="approach__header">
          <div data-reveal>
            <p className="section-kicker">
              <LeafMark className="section-kicker__mark" />
              How I Work
            </p>
            <h2 className="section-title approach__title">A good day in the field.</h2>
          </div>
          <p className="approach__intro" data-reveal>
            From the first conversation to the last deploy, I follow the same five-step loop. It keeps
            the work honest — and makes the fast parts safe.
          </p>
        </header>

        <div className="approach__layout">
          <aside className="approach__visual">
            <ProcessDaylight />
          </aside>

          <ol className="process-steps">
            {processSteps.map((step) => (
              <li key={step.number} className="process-step" data-process-step data-reveal data-reveal-y="22">
                <div className="process-step__top">
                  <span className="process-step__number">{step.number}</span>
                  <span className="process-step__detail">{step.detail}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <aside className="approach__callout" data-reveal>
          <LeafMark className="approach__callout-mark" />
          <p>
            <strong>AI-assisted, human-accountable.</strong> I use agents where they add leverage, and
            I stay responsible for the spec, the review and what reaches production.
          </p>
        </aside>
      </div>
    </section>
  );
}
