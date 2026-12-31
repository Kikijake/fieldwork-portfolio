import { LeafMark } from "@/components/ui/Icons";

const principles = [
  {
    title: "Make it make sense.",
    body:
      "I start with the real business and the people using it, not the first ticket. I ask questions early and write down what we're actually solving.",
  },
  {
    title: "Make it hold.",
    body:
      "I care about what happens when the network drops, the queue backs up or the data is messy. Reliability is designed in, tested, and watched in production.",
  },
  {
    title: "Leave the field clearer.",
    body:
      "I write the spec, the tests and the handover notes. The next person — a teammate or future me — should be able to move faster because the work is legible.",
  },
];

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
            <h2 className="section-title approach__title">A simple way of working.</h2>
          </div>
          <p className="approach__intro" data-reveal>
            Three habits that keep the work honest — from the first conversation to the day it goes live.
          </p>
        </header>

        <div className="about__principles approach__principles">
          {principles.map((principle) => (
            <article key={principle.title} className="principle" data-reveal>
              <span className="principle__mark" aria-hidden="true">
                <LeafMark />
              </span>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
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
